import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { fetchTriviaQuestions, TriviaApiError, type TriviaQuestion } from '../services/triviaApi';
import { useAppTheme } from '../theme/AppTheme';

type Props = CompositeScreenProps<BottomTabScreenProps<MainTabParamList, 'List'>, NativeStackScreenProps<RootStackParamList>>;

export function ListScreen({ navigation }: Props) {
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const { colors, mode, ready: themeReady, saving: themeSaving, saveError: themeSaveError, setMode } = useAppTheme();

  async function loadQuestions() {
    setLoading(true); setError(null);
    try { setQuestions(await fetchTriviaQuestions()); }
    catch (cause) { setError(cause instanceof TriviaApiError ? cause.message : 'Sorular yüklenirken bir hata oluştu.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { void loadQuestions(); }, []);

  const filteredQuestions = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('tr-TR');
    if (!normalizedSearch) return questions;
    return questions.filter((item) => item.question.toLocaleLowerCase('tr-TR').includes(normalizedSearch));
  }, [questions, search]);

  const s = styles(colors);
  return <View style={s.container}>
    <View style={s.topRow}>
      <View><Text style={s.eyebrow}>G231210067  ·  K11</Text><Text style={s.title}>Bilgi Yarışması</Text></View>
      <View style={s.themeControl}>
        <Text style={s.themeLabel}>{mode === 'dark' ? 'Karanlık' : 'Aydınlık'}</Text>
        <Switch
          accessibilityLabel="Karanlık tema"
          value={mode === 'dark'}
          disabled={!themeReady || themeSaving}
          onValueChange={(isDark) => void setMode(isDark ? 'dark' : 'light')}
          trackColor={{ false: colors.border, true: colors.accent }}
          thumbColor={colors.surface}
          ios_backgroundColor={colors.border}
        />
      </View>
    </View>
    <Text style={s.subtitle}>Tarih 7 <Text style={s.dot}>•</Text> Tarih kategorisinden kendini sına</Text>
    {themeSaveError ? <Text accessibilityRole="alert" style={s.themeError}>Tema tercihi saklanamadı; yeniden başlatınca varsayılan tema kullanılabilir.</Text> : null}
    <View style={s.searchBox}><Text style={s.searchIcon}>⌕</Text><TextInput
      value={search} onChangeText={setSearch} placeholder="Sorularda ara..." placeholderTextColor={colors.muted}
      accessibilityLabel="Sorularda ara" returnKeyType="search" style={s.input} clearButtonMode="while-editing"
    /></View>
    <View style={s.sectionRow}><Text style={s.sectionTitle}>Sorular</Text><Text style={s.count}>{filteredQuestions.length} SORU</Text></View>
    {loading ? <View style={s.stateCard}><ActivityIndicator color={colors.accent} size="small" /><Text style={s.stateText}>Sorular hazırlanıyor...</Text></View> : null}
    {error ? <View style={s.errorCard}><Text style={s.errorText}>{error}</Text><Pressable onPress={() => void loadQuestions()}><Text style={s.retry}>Yeniden dene  ↗</Text></Pressable></View> : null}
    <FlatList
      style={s.list} contentContainerStyle={s.listContent} data={filteredQuestions}
      keyExtractor={(item) => item.question}
      renderItem={({ item, index }) => {
        const difficulty = item.difficulty === 'easy' ? 'Kolay' : item.difficulty === 'medium' ? 'Orta' : 'Zor';
        return <Pressable style={({ pressed }) => [s.card, pressed && s.pressed]} onPress={() => navigation.navigate('Detail', { question: { question: item.question, difficulty, options: item.options, correctAnswer: item.correctAnswer } })}>
          <View style={s.cardTop}><Text style={s.number}>Soru {String(index + 1).padStart(2, '0')}</Text><View style={[s.badge, item.difficulty === 'easy' ? s.easy : item.difficulty === 'hard' ? s.hard : s.medium]}><Text style={item.difficulty === 'easy' ? s.easyText : item.difficulty === 'hard' ? s.hardText : s.mediumText}>{difficulty}</Text></View></View>
          <Text style={s.question}>{item.question}</Text>
          <Text style={s.open}>Soruyu yanıtla  <Text style={s.arrow}>→</Text></Text>
        </Pressable>;
      }}
      ListEmptyComponent={!loading && !error ? <View style={s.empty}><Text style={s.emptyEmoji}>{questions.length === 0 ? '◷' : '⌕'}</Text><Text style={s.emptyTitle}>{questions.length === 0 ? 'Henüz soru yok' : 'Eşleşme bulunamadı'}</Text><Text style={s.stateText}>{questions.length === 0 ? 'Sorular yüklendiğinde burada görünecek.' : 'Başka bir kelimeyle tekrar ara.'}</Text></View> : undefined}
    />
  </View>;
}

const styles = (c: ReturnType<typeof useAppTheme>['colors']) => StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 16 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: c.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginBottom: 6 },
  title: { color: c.text, fontSize: 27, fontWeight: '800', letterSpacing: -0.7 },
  subtitle: { color: c.muted, fontSize: 14, marginTop: 5, marginBottom: 20 }, dot: { color: c.accent },
  themeControl: { alignItems: 'center', gap: 2 }, themeLabel: { color: c.muted, fontSize: 10, fontWeight: '700' }, themeError: { color: c.wrong, fontSize: 12, marginTop: -12, marginBottom: 10 },
  searchBox: { height: 52, borderRadius: 15, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 23 },
  searchIcon: { color: c.muted, fontSize: 25, marginRight: 9, transform: [{ rotate: '-20deg' }] }, input: { flex: 1, color: c.text, fontSize: 15, paddingVertical: 0 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }, sectionTitle: { color: c.text, fontSize: 18, fontWeight: '700' }, count: { color: c.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  list: { flex: 1, marginHorizontal: -4 }, listContent: { paddingHorizontal: 4, paddingBottom: 24, flexGrow: 1 },
  card: { backgroundColor: c.surface, borderRadius: 18, borderWidth: 1, borderColor: c.border, padding: 17, marginBottom: 11 }, pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }, number: { color: c.muted, fontSize: 11, fontWeight: '700', letterSpacing: 0.7 }, badge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 }, easy: { backgroundColor: c.easy }, medium: { backgroundColor: c.medium }, hard: { backgroundColor: c.hard }, easyText: { color: c.easyText, fontSize: 11, fontWeight: '800' }, mediumText: { color: c.mediumText, fontSize: 11, fontWeight: '800' }, hardText: { color: c.hardText, fontSize: 11, fontWeight: '800' },
  question: { color: c.text, fontSize: 16, fontWeight: '700', lineHeight: 23 }, open: { color: c.accent, fontSize: 12, fontWeight: '700', marginTop: 15 }, arrow: { fontSize: 16 },
  stateCard: { minHeight: 56, marginBottom: 14, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, borderRadius: 15 }, stateText: { color: c.muted, fontSize: 14 }, errorCard: { padding: 16, backgroundColor: c.surface, borderRadius: 14, gap: 8 }, errorText: { color: c.wrong, fontSize: 14 }, retry: { color: c.accent, fontWeight: '700' },
  empty: { flex: 1, minHeight: 200, alignItems: 'center', justifyContent: 'center', gap: 8 }, emptyEmoji: { color: c.accent, fontSize: 35 }, emptyTitle: { color: c.text, fontSize: 17, fontWeight: '700' },
});
