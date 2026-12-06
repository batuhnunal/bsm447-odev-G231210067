import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useAppTheme } from '../theme/AppTheme';
import { isQuestionSaved, removeSavedQuestion, saveQuestion } from '../services/savedStorage';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function DetailScreen({ route }: Props) {
  const { question } = route.params;
  const [options] = useState(() => shuffle(question.options ?? []));
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const { colors } = useAppTheme();
  const answered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;
  const s = styles(colors);

  useEffect(() => {
    let active = true;
    isQuestionSaved(question.question)
      .then((value) => { if (active) setSaved(value); })
      .catch(() => { if (active) setSaveError('Kaydedilen sorular okunamadı.'); });
    return () => { active = false; };
  }, [question.question]);

  async function toggleSaved() {
    setSaving(true);
    setSaveError(null);
    try {
      if (saved) {
        await removeSavedQuestion(question.question);
        setSaved(false);
      } else {
        await saveQuestion(question);
        setSaved(true);
      }
    } catch {
      setSaveError('Değişiklik kaydedilemedi. Tekrar deneyin.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={s.container}>
      <View style={s.metaRow}>
        <Text style={s.label}>TARİH 7</Text>
        <View style={s.metaActions}>
          <View style={s.difficulty}><Text style={s.difficultyText}>{question.difficulty}</Text></View>
          <Pressable accessibilityRole="button" accessibilityState={{ disabled: saving }} accessibilityLabel={saved ? 'Kaydedilenlerden çıkar' : 'Soruyu kaydet'} disabled={saving} onPress={() => void toggleSaved()} style={[s.saveButton, saved && s.savedButton]}>
            <Text style={[s.saveButtonText, saved && s.savedButtonText]}>{saving ? '...' : saved ? '▣ Kaydedildi' : '＋ Kaydet'}</Text>
          </Pressable>
        </View>
      </View>
      {saveError ? <Text accessibilityRole="alert" style={s.saveError}>{saveError}</Text> : null}
      <Text style={s.progress}>BİLGİ YARIŞMASI  ·  SORU</Text>
      <Text style={s.question}>{question.question}</Text>
      <Text style={s.hint}>Doğru olduğunu düşündüğün seçeneği işaretle.</Text>

      <View style={s.options}>
        {options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const isAnswer = option === question.correctAnswer;
          const showCorrect = answered && isAnswer;
          const showWrong = answered && isSelected && !isAnswer;
          return <Pressable
            key={`${option}-${index}`}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected, disabled: answered }}
            disabled={answered}
            onPress={() => setSelectedAnswer(option)}
            style={[s.option, showCorrect && s.correctOption, showWrong && s.wrongOption]}
          >
            <View style={[s.letter, showCorrect && s.correctLetter, showWrong && s.wrongLetter]}>
              <Text style={[s.letterText, (showCorrect || showWrong) && s.feedbackLetter]}>{String.fromCharCode(65 + index)}</Text>
            </View>
            <Text style={[s.optionText, showCorrect && { color: colors.correct }, showWrong && { color: colors.wrong }]}>{option}</Text>
            {showCorrect ? <Text style={[s.resultMark, { color: colors.correct }]}>✓</Text> : null}
            {showWrong ? <Text style={[s.resultMark, { color: colors.wrong }]}>×</Text> : null}
          </Pressable>;
        })}
      </View>

      {answered ? <View accessibilityLiveRegion="polite" style={[s.feedback, isCorrect ? s.correctFeedback : s.wrongFeedback]}>
        <Text style={[s.feedbackTitle, { color: isCorrect ? colors.correct : colors.wrong }]}>{isCorrect ? '✓  Doğru cevap!' : '✕  Yanlış cevap'}</Text>
        {!isCorrect ? <Text style={s.feedbackBody}>Doğru yanıt: {question.correctAnswer}</Text> : null}
      </View> : null}
    </View>
  );
}

const styles = (c: ReturnType<typeof useAppTheme>['colors']) => StyleSheet.create({
  container: { flex: 1, backgroundColor: c.bg, padding: 22, paddingTop: 28 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  metaActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { color: c.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  difficulty: { backgroundColor: c.accentSoft, paddingHorizontal: 11, paddingVertical: 6, borderRadius: 20 },
  difficultyText: { color: c.accent, fontSize: 11, fontWeight: '800' },
  saveButton: { borderColor: c.border, borderWidth: 1, backgroundColor: c.surface, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  savedButton: { backgroundColor: c.accentSoft, borderColor: c.accent },
  saveButtonText: { color: c.text, fontSize: 11, fontWeight: '800' },
  savedButtonText: { color: c.accent }, saveError: { color: c.wrong, fontSize: 13, marginTop: -16, marginBottom: 14 },
  progress: { color: c.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 12 },
  question: { color: c.text, fontSize: 24, lineHeight: 33, fontWeight: '700', letterSpacing: -0.4 },
  hint: { color: c.muted, fontSize: 14, lineHeight: 20, marginTop: 11, marginBottom: 24 },
  options: { gap: 11 },
  option: { minHeight: 60, flexDirection: 'row', alignItems: 'center', backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, borderRadius: 15, paddingHorizontal: 13, paddingVertical: 11 },
  correctOption: { backgroundColor: c.accentSoft, borderColor: c.correct },
  wrongOption: { backgroundColor: c.bg, borderColor: c.wrong },
  letter: { width: 34, height: 34, borderRadius: 11, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  correctLetter: { backgroundColor: c.correct }, wrongLetter: { backgroundColor: c.wrong },
  letterText: { color: c.muted, fontSize: 13, fontWeight: '800' }, feedbackLetter: { color: '#FFFFFF' },
  optionText: { flex: 1, color: c.text, fontSize: 15, lineHeight: 21, fontWeight: '600' },
  resultMark: { fontSize: 20, fontWeight: '800', marginLeft: 8 },
  feedback: { marginTop: 18, borderRadius: 15, padding: 15, borderWidth: 1 },
  correctFeedback: { backgroundColor: c.accentSoft, borderColor: c.correct },
  wrongFeedback: { backgroundColor: c.bg, borderColor: c.wrong },
  feedbackTitle: { fontSize: 15, fontWeight: '800' }, feedbackBody: { color: c.text, fontSize: 14, marginTop: 7, lineHeight: 20 },
});
