export interface Word {
  en: string;
  geo: string;
  example: string;
  pronunciation?: string;
  image?: string;
}

export interface VocabularyCategory {
  name: string;
  nameGeo: string;
  icon: string;
  words: Word[];
}

export interface GrammarTopic {
  title: string;
  titleGeo: string;
  description: string;
  descriptionGeo: string;
  level: "beginner" | "intermediate" | "advanced";
  examples: { en: string; geo: string }[];
  rules: { en: string; geo: string }[];
  exercises?: Exercise[];
}

export interface Phrase {
  en: string;
  geo: string;
  usage: string;
  audio?: string;
}

export interface Exercise {
  question: string;
  questionGeo: string;
  type: "multiple-choice" | "fill-blank" | "translate" | "listening" | "writing";
  options?: string[];
  correct: number | string;
  explanation?: string;
  explanationGeo?: string;
}

export interface Dialogue {
  title: string;
  titleGeo: string;
  scenario: string;
  lines: { speaker: string; en: string; geo: string }[];
}

export interface Achievement {
  id: string;
  title: string;
  titleGeo: string;
  description: string;
  descriptionGeo: string;
  icon: string;
  unlocked: boolean;
}
