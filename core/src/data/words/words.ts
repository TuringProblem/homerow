import type { WordType } from "../types/wordtypes"

type MappedWordObj = {
  word: string;
  xp: number;
}

const MAPPED_WORDS: Record<WordType, MappedWordObj[]> = {
  "normal": [
    { word: "the", xp: 10 }, { word: "and", xp: 10 }, { word: "for", xp: 10 }, { word: "you", xp: 10 }, { word: "with", xp: 15 }, { word: "have", xp: 15 },
    /**
        "this", "from", "they", "will",
        "what", "about ", "which", "when", "make", "like", "time", "just", "know", "take",
        "people", "into", "year", "good", "some", "could", "them", "other", "than", "then",
        "look", "only", "come", "over", "think", "also", "back", "after", "work", "first",
        "well", "even", "want", "because", "these", "give", "most", "food", "cozy", "warm",
        "flask", "salad", "glad", "hall", "dash", "lake", "shall", "jade", "half", "keys",
        "tall", "ball", "small", "something", "of", "dog", "cat", "meow"
    **/
  ],

  "java": [
    { word: "System.out.println", xp: 150 }, { word: "final", xp: 25 }, { word: "int", xp: 10 }, { word: "Object", xp: 40 },
    { word: "String", xp: 40 }, { word: "Integer", xp: 50 }, { word: "Float", xp: 40 }, { word: "float", xp: 25 }, { word: "import", xp: 30 },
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
export const getWords = (val: MappedWordObj[]): string[] => val.map(x => x.word);
export const getXp = (val: string, type: string): number => {
  if (type === "java") return MAPPED_WORDS.java.filter(x => x.word === val).map(x => x.xp).reduce((acc, n) => acc + n);
  if (type === "normal") return MAPPED_WORDS.normal.filter(x => x.word === val).map(x => x.xp).reduce((acc, n) => acc + n);

  return 0;
}

export const pickWords = (r: number, previous?: string, wordType?: WordType | string): string => {

  let pool: string[] = [];
  switch (wordType) {
    case "java": pool = filterValue(getWords(MAPPED_WORDS.java), previous); console.log(getXp(pool[Math.floor(r * pool.length)], "java")); break;
    case "normal": pool = filterValue(getWords(MAPPED_WORDS.normal), previous); console.log(getXp(pool[Math.floor(r * pool.length)], "normal")); break;
    default:
  }

  // const pool: string[] = previous ? WORDS.filter((w) => w !== previous) : WORDS;

  return pool[Math.floor(r * pool.length)];
}


