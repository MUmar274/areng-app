export interface ParsedResponse {
  word: string; // 1. Word / Expression / Sentence
  wordType: string; // 2. Word Type
  arabicMeaning: string; // 3. Arabic Meaning
  explanation: string; // 4. Explanation (English & Arabic)
  usageNotes: string; // 5. Usage Notes (English & Arabic)
  synonyms: string[]; // 6. Synonyms
  examples: ExampleSentence[]; // 7. Example Sentences
  rawText?: string; // Fallback
}

export interface ExampleSentence {
  english: string;
  arabic: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export type SearchHistoryItem = {
  query: string;
  timestamp: number;
};