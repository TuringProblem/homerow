import type { WordType } from "../data/types/wordtypes";

export type WordState = {
  word: string;
  pos: number;
  missed: boolean;
  errors: number;
  wordType?: WordType;
};

type WordMap = { state: WordState; done: boolean };

export const newWord = (word: string): WordState => {
  return { word, pos: 0, missed: false, errors: 0 }
}

export const press = (s: WordState, key: string): WordMap => {
  if (key !== s.word[s.pos]) {
    return { state: { ...s, missed: true, errors: s.errors + 1, wordType: s.wordType }, done: false };
  }

  const pos = s.pos + 1;

  return { state: { ...s, pos, missed: false, wordType: s.wordType }, done: pos === s.word.length };
}

