export type QuestionSummary = {
  question: string;
  difficulty: string;
  options: string[];
  correctAnswer: string;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { question: QuestionSummary };
};

export type MainTabParamList = { List: undefined; Saved: undefined };
