export type QuestionSummary = {
  question: string;
  difficulty: string;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { question: QuestionSummary };
};

export type MainTabParamList = {
  List: undefined;
  Saved: undefined;
};
