import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QuestionSummary } from '../navigation/types';

const STORAGE_KEY = '@k11-bilgi-yarismasi/saved-questions-v1';

function isQuestionSummary(value: unknown): value is QuestionSummary {
  if (!value || typeof value !== 'object') return false;
  const question = value as Partial<QuestionSummary>;
  return typeof question.question === 'string'
    && typeof question.difficulty === 'string'
    && Array.isArray(question.options)
    && question.options.every((option) => typeof option === 'string')
    && typeof question.correctAnswer === 'string';
}

async function readSavedQuestions(): Promise<QuestionSummary[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isQuestionSummary) : [];
  } catch {
    return [];
  }
}

export async function getSavedQuestions(): Promise<QuestionSummary[]> {
  return readSavedQuestions();
}

export async function isQuestionSaved(questionText: string): Promise<boolean> {
  const questions = await readSavedQuestions();
  return questions.some((item) => item.question === questionText);
}

export async function saveQuestion(question: QuestionSummary): Promise<void> {
  const questions = await readSavedQuestions();
  if (questions.some((item) => item.question === question.question)) return;
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([...questions, question]));
}

export async function removeSavedQuestion(questionText: string): Promise<void> {
  const questions = await readSavedQuestions();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(questions.filter((item) => item.question !== questionText)));
}
