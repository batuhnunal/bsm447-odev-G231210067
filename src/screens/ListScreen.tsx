import { Button, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'List'>,
  NativeStackScreenProps<RootStackParamList>
>;

const sampleQuestion = {
  question: 'Örnek tarih sorusu burada gösterilecek.',
  difficulty: 'Kolay',
};

export function ListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Soru listesi</Text>
      <Text style={styles.description}>API soruları ve arama alanı bu ekrana eklenecek.</Text>
      <Button
        title="Örnek sorunun detayını aç"
        onPress={() => navigation.navigate('Detail', { question: sampleQuestion })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '700' },
  description: { fontSize: 16, textAlign: 'center' },
});
