import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList, QuestionSummary } from '../navigation/types';
import { getSavedQuestions, removeSavedQuestion } from '../services/savedStorage';
import { useAppTheme } from '../theme/AppTheme';

type Props = CompositeScreenProps<BottomTabScreenProps<MainTabParamList, 'Saved'>, NativeStackScreenProps<RootStackParamList>>;

export function SavedScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const [questions, setQuestions] = useState<QuestionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try { setQuestions(await getSavedQuestions()); }
    catch { setError('Kaydedilen sorular yüklenemedi.'); }
    finally { setLoading(false); }
  }, []);

  useFocusEffect(useCallback(() => { void loadQuestions(); }, [loadQuestions]));

  async function remove(questionText: string) {
    setRemoving(questionText);
    setError(null);
    try {
      await removeSavedQuestion(questionText);
      setQuestions((current) => current.filter((item) => item.question !== questionText));
    } catch {
      setError('Soru kaydedilenlerden çıkarılamadı.');
    } finally { setRemoving(null); }
  }

  const s = styles(colors);
  return <View style={s.container}>
    <Text style={s.eyebrow}>KİŞİSEL LİSTEN</Text>
    <Text style={s.title}>Tekrar edeceğim sorular</Text>
    <Text style={s.description}>Daha sonra tekrar etmek istediğin sorular burada.</Text>
    {loading ? <View style={s.loadingCard}><ActivityIndicator color={colors.accent} size="small" /><Text style={s.muted}>Kaydedilenler yükleniyor...</Text></View> : null}
    {error ? <View style={s.message}><Text style={s.error}>{error}</Text><Pressable onPress={() => void loadQuestions()}><Text style={s.action}>Yeniden dene</Text></Pressable></View> : null}
    <FlatList
      style={s.list}
      data={questions}
      keyExtractor={(item) => item.question}
      contentContainerStyle={questions.length === 0 ? s.emptyList : s.listContent}
      renderItem={({ item }) => <View style={s.card}>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Detail', { question: item })} style={s.questionArea}>
          <Text style={s.difficulty}>{item.difficulty}</Text>
          <Text style={s.question}>{item.question}</Text>
          <Text style={s.open}>Soruyu aç  →</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Kaydedilenlerden çıkar" disabled={removing === item.question} onPress={() => void remove(item.question)} style={s.removeButton}>
          <Text style={s.removeText}>{removing === item.question ? '...' : 'Çıkar'}</Text>
        </Pressable>
      </View>}
      ListEmptyComponent={!loading && !error ? <View style={s.center}><Text style={s.bookmark}>▣</Text><Text style={s.emptyTitle}>Henüz kayıtlı soru yok</Text><Text style={s.muted}>Bir soruyu detay ekranından kaydedebilirsin.</Text></View> : undefined}
    />
  </View>;
}

const styles = (c: ReturnType<typeof useAppTheme>['colors']) => StyleSheet.create({
  container: { flex: 1, backgroundColor: c.bg, padding: 22, paddingTop: 20 },
  eyebrow: { color: c.accent, fontSize: 10, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: c.text, fontSize: 25, fontWeight: '800', marginTop: 6 },
  description: { color: c.muted, fontSize: 14, lineHeight: 20, marginTop: 6, marginBottom: 18 },
  list: { flex: 1, marginHorizontal: -3 }, listContent: { paddingHorizontal: 3, paddingBottom: 20 },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
  card: { backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, borderRadius: 16, padding: 15, marginBottom: 11 },
  questionArea: { gap: 8 }, difficulty: { color: c.accent, fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  question: { color: c.text, fontSize: 15, lineHeight: 22, fontWeight: '700' }, open: { color: c.accent, fontSize: 12, fontWeight: '700', marginTop: 2 },
  removeButton: { alignSelf: 'flex-end', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 12, marginTop: 8, backgroundColor: c.accentSoft },
  removeText: { color: c.accent, fontSize: 12, fontWeight: '800' },
  loadingCard: { minHeight: 56, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, borderRadius: 15 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 9, padding: 20 },
  bookmark: { color: c.accent, fontSize: 34 }, emptyTitle: { color: c.text, fontSize: 17, fontWeight: '700' },
  muted: { color: c.muted, fontSize: 14, textAlign: 'center' },
  message: { backgroundColor: c.surface, borderRadius: 14, padding: 14, gap: 7 }, error: { color: c.wrong, fontSize: 13 }, action: { color: c.accent, fontSize: 13, fontWeight: '700' },
});
