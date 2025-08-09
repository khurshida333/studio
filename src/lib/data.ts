export type Word = {
  word: string;
  pronunciation: string;
  definition: string;
  example: string;
};

export const dailyWord: Word = {
  word: "Ephemeral",
  pronunciation: "/əˈfem(ə)rəl/",
  definition: "Lasting for a very short time.",
  example: "The beauty of the cherry blossoms is ephemeral, lasting only for a week.",
};

export type QuizQuestion = {
  id: number;
  type: 'multiple-choice' | 'fill-in-the-blank';
  question: string;
  options?: string[];
  answer: string;
  word: string;
};

export const practiceQuiz: QuizQuestion[] = [
  {
    id: 1,
    type: 'multiple-choice',
    question: "Which word means 'lasting for a very short time'?",
    options: ["Eternal", "Ephemeral", "Enduring", "Everlasting"],
    answer: "Ephemeral",
    word: "Ephemeral",
  },
  {
    id: 2,
    type: 'fill-in-the-blank',
    question: "The artist's fame was ______, soon forgotten by the public.",
    answer: "ephemeral",
    word: "Ephemeral",
  },
    {
    id: 3,
    type: 'multiple-choice',
    question: "What is a synonym for 'ubiquitous'?",
    options: ["Rare", "Scarce", "Pervasive", "Limited"],
    answer: "Pervasive",
    word: "Ubiquitous",
  },
];


export type LeaderboardEntry = {
  rank: number;
  name: string;
  score: number;
};

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Alex Ray", score: 2450 },
  { rank: 2, name: "Jamie Fox", score: 2300 },
  { rank: 3, name: "Samira K.", score: 2280 },
  { rank: 4, name: "Taylor B.", score: 2100 },
  { rank: 5, name: "Casey Miller", score: 1950 },
  { rank: 6, name: "Jordan P.", score: 1890 },
  { rank: 7, name: "Morgan L.", score: 1750 },
];

export type ProgressStats = {
    wordsLearned: number;
    streak: number;
    accuracy: number;
}

export const userProgress: ProgressStats = {
    wordsLearned: 128,
    streak: 14,
    accuracy: 92,
};

export const weeklyProgress = [
  { day: "Mon", words: 5 },
  { day: "Tue", words: 7 },
  { day: "Wed", words: 6 },
  { day: "Thu", words: 8 },
  { day: "Fri", words: 7 },
  { day: "Sat", words: 9 },
  { day: "Sun", words: 8 },
];
