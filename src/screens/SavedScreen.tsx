import { StyleSheet, Text, View } from 'react-native';

export function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tekrar edeceğim sorular</Text>
      <Text style={styles.description}>Kaydedilen sorular bu ekranda listelenecek.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  description: { fontSize: 16, textAlign: 'center' },
});
