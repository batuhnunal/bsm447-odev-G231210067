import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { fetchTriviaQuestions, TriviaApiError, type TriviaQuestion } from '../services/triviaApi';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'List'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function ListScreen({ navigation }: Props) {
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadQuestions() {
    setLoading(true);
    setError(null);
    try {
      setQuestions(await fetchTriviaQuestions());
    } catch (cause) {
      setError(cause instanceof TriviaApiError ? cause.message : 'Sorular yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadQuestions();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tarih bilgi yarışması</Text>
      <Text style={styles.description}>Open Trivia DB · Tarih · Kategori 23</Text>
      {loading ? <ActivityIndicator accessibilityLabel="Sorular yükleniyor" /> : null}
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      {!loading && error ? <Button title="Yeniden dene" onPress={() => void loadQuestions()} /> : null}
      <FlatList
        style={styles.list}
        data={questions}
        keyExtractor={(item, index) => `${item.question}-${index}`}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text style={styles.question}>{index + 1}. {item.question}</Text>
            <Text style={styles.meta}>Zorluk: {item.difficulty === 'easy' ? 'Kolay' : item.difficulty === 'medium' ? 'Orta' : 'Zor'}</Text>
            <Button
              title="Soruyu aç"
              onPress={() => navigation.navigate('Detail', {
                question: { question: item.question, difficulty: item.difficulty },
              })}
            />
          </View>
        )}
        ListEmptyComponent={!loading && !error ? <Text style={styles.description}>Şu anda gösterilecek soru yok.</Text> : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '700' },
  description: { fontSize: 16, textAlign: 'center' },
  error: { color: '#b42318', fontSize: 15 },
  list: { flex: 1 },
  card: { paddingVertical: 16, gap: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#888' },
  question: { fontSize: 17, fontWeight: '600' },
  meta: { fontSize: 14, opacity: 0.7, textTransform: 'capitalize' },
});
