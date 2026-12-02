import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export function DetailScreen({ route }: Props) {
  const { question } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Soru detayı</Text>
      <Text style={styles.question}>{question.question}</Text>
      <Text>Zorluk: {question.difficulty}</Text>
      <Text style={styles.note}>Karışık şıklar ve cevaplama alanı bu ekrana eklenecek.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 14 },
  label: { fontSize: 14, fontWeight: '600', textTransform: 'uppercase', opacity: 0.65 },
  question: { fontSize: 22, fontWeight: '700' },
  note: { fontSize: 15, opacity: 0.7 },
});
