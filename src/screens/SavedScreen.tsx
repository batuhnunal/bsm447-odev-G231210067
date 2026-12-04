import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../theme/AppTheme';

export function SavedScreen() {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <Text style={[styles.title, { color: colors.text }]}>Tekrar edeceğim sorular</Text>
      <Text style={[styles.description, { color: colors.muted }]}>Kaydedilen sorular bu ekranda listelenecek.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  description: { fontSize: 16, textAlign: 'center' },
});
