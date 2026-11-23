/* eslint-disable @typescript-eslint/no-explicit-any */
// Minimal type placeholders used across the codebase
// Adjust as needed when real definitions are added
export type ClientQuestion = any;
export type UserStats = any;
export type HistoryItem = any;
export type AnswerSubmissionResult = any;
export type Question = any;
export type SearchResult = any;
export type LeaderboardEntry = any;

export interface GhostBenchmarkData {
  id?: string;
  pin?: string;
  ghostName?: string;
  creatorName?: string;
  playerName?: string;
  ghostTimeMs?: number;
  playerTimeMs?: number;
  splitDeltaMs?: number;
  splitDeltaSeconds?: number;
  currentQuestion?: number;
  totalQuestions?: number;
  outcome?: 'won' | 'lost' | 'tied';
  questions?: Array<{
    id?: string;
    question: string;
    options: string[];
    correctIndex?: number;
  }>;
}

