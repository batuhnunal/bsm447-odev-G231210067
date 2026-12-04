import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useAppTheme } from '../theme/AppTheme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export function DetailScreen({ route }: Props) {
  const { question } = route.params;
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <Text style={[styles.label, { color: colors.accent }]}>Tarih 7 · Soru</Text>
      <Text style={[styles.question, { color: colors.text }]}>{question.question}</Text>
      <Text style={{ color: colors.muted }}>Zorluk: {question.difficulty}</Text>
      <Text style={[styles.note, { color: colors.muted }]}>Cevap seçenekleri yakında burada.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 14 },
  label: { fontSize: 14, fontWeight: '600', textTransform: 'uppercase', opacity: 0.65 },
  question: { fontSize: 22, fontWeight: '700' },
  note: { fontSize: 15, opacity: 0.7 },
});
