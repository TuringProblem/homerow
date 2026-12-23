import type { WordType } from "../types/wordtypes"


const MAPPED_WORDS: Record<WordType, string[]> = {
  "normal": [
    "the", "and", "for", "you", "with", "have", "this", "from", "they", "will",
    "what", "about", "which", "when", "make", "like", "time", "just", "know", "take",
    "people", "into", "year", "good", "some", "could", "them", "other", "than", "then",
    "look", "only", "come", "over", "think", "also", "back", "after", "work", "first",
    "well", "even", "want", "because", "these", "give", "most", "food", "cozy", "warm",
    "flask", "salad", "glad", "hall", "dash", "lake", "shall", "jade", "half", "keys",
    "tall", "ball", "small", "something", "of", "dog", "cat", "meow"
  ],

  "java": [
    "System.out.println", "final", "int", "Object", "String", "Integer", "Float", "float",
    "import", "static"
  ]
}

/**
const WORDS: string[] = [
  "the", "and", "for", "you", "with", "have", "this", "from", "they", "will",
  "what", "about", "which", "when", "make", "like", "time", "just", "know", "take",
  "people", "into", "year", "good", "some", "could", "them", "other", "than", "then",
  "look", "only", "come", "over", "think", "also", "back", "after", "work", "first",
  "well", "even", "want", "because", "these", "give", "most", "food", "cozy", "warm",
  "flask", "salad", "glad", "hall", "dash", "lake", "shall", "jade", "half", "keys",
  "tall", "ball", "small", "something", "of", "dog", "cat", "meow"
];
**/

export const filterValue = (val: string[], previous?: string) => { return previous ? val.filter((w) => w !== previous) : val }

export const pickWord = (r: number, previous?: string, wordType?: WordType | string): string => {
  let pool: string[] = [];
  switch (wordType) {
    case "java": pool = filterValue(MAPPED_WORDS["java"], previous); break;
    case "normal": pool = filterValue(MAPPED_WORDS["normal"], previous); break;
    default:
  }

  // const pool: string[] = previous ? WORDS.filter((w) => w !== previous) : WORDS;

  return pool[Math.floor(r * pool.length)];
}


