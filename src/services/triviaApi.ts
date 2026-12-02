import { decodeHtml } from '../utils/decodeHtml';

const API_URL = 'https://opentdb.com/api.php';
const HISTORY_CATEGORY_ID = 23;
const RATE_LIMIT_WAIT_MS = 5_000;
const MAX_RATE_LIMIT_RETRIES = 3;

export type TriviaQuestion = {
  category: string;
  type: 'multiple' | 'boolean';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  correctAnswer: string;
  incorrectAnswers: string[];
  options: string[];
};

type OpenTdbQuestion = {
  category: string;
  type: 'multiple' | 'boolean';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

type OpenTdbResponse = {
  response_code: number;
  results: OpenTdbQuestion[];
};

export class TriviaApiError extends Error {
  constructor(message: string, public readonly responseCode?: number) {
    super(message);
    this.name = 'TriviaApiError';
  }
}

const wait = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function normalizeQuestion(question: OpenTdbQuestion): TriviaQuestion {
  const correctAnswer = decodeHtml(question.correct_answer);
  const incorrectAnswers = question.incorrect_answers.map(decodeHtml);
  return {
    category: decodeHtml(question.category),
    type: question.type,
    difficulty: question.difficulty,
    question: decodeHtml(question.question),
    correctAnswer,
    incorrectAnswers,
    options: shuffle([correctAnswer, ...incorrectAnswers]),
  };
}

/** Loads multiple choice questions from Open Trivia DB's History category (23). */
export async function fetchTriviaQuestions(amount = 10): Promise<TriviaQuestion[]> {
  const safeAmount = Math.max(1, Math.min(50, Math.floor(amount)));
  const url = `${API_URL}?amount=${safeAmount}&category=${HISTORY_CATEGORY_ID}&type=multiple`;

  for (let retry = 0; ; retry += 1) {
    let response: Response;
    try {
      response = await fetch(url);
    } catch {
      throw new TriviaApiError('Trivia API sunucusuna ulaşılamadı. İnternet bağlantınızı kontrol edin.');
    }

    if (!response.ok) {
      throw new TriviaApiError(`Trivia API isteği başarısız oldu (HTTP ${response.status}).`);
    }

    let data: OpenTdbResponse;
    try {
      data = (await response.json()) as OpenTdbResponse;
    } catch {
      throw new TriviaApiError('Trivia API geçersiz bir yanıt döndürdü.');
    }

    if (data.response_code === 0) {
      return data.results.map(normalizeQuestion);
    }

    if (data.response_code === 5 && retry < MAX_RATE_LIMIT_RETRIES) {
      await wait(RATE_LIMIT_WAIT_MS);
      continue;
    }

    const messages: Record<number, string> = {
      1: 'İstenen sayıda soru bulunamadı.',
      2: 'Trivia API isteğinde geçersiz parametre var.',
      3: 'Trivia API oturumu bulunamadı.',
      4: 'Trivia API soru havuzu tükendi.',
      5: 'Trivia API hız sınırı aşıldı. Biraz sonra yeniden deneyin.',
    };
    throw new TriviaApiError(messages[data.response_code] ?? 'Trivia API bilinmeyen bir hata döndürdü.', data.response_code);
  }
}
