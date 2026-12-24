
type MappedWordObj = {
  word: string;
  xp: number;
}

export const WORD_TYPES = ["normal", "java"] as const;
export type WordType = typeof WORD_TYPES[number];

const MAPPED_WORDS: Record<WordType, MappedWordObj[]> = {
  "normal": [
    { word: "the", xp: 10 }, { word: "and", xp: 10 }, { word: "for", xp: 10 }, { word: "you", xp: 10 }, { word: "with", xp: 15 }, { word: "have", xp: 15 },
    { word: "this", xp: 15 }, { word: "from", xp: 15 }, { word: "they", xp: 15 }, { word: "will", xp: 15 }, { word: "what", xp: 15 },
    { word: "about ", xp: 25 }, { word: "which", xp: 20 }, { word: "when", xp: 15 }, { word: "make", xp: 15 }, { word: "like", xp: 15 }, { word: "time", xp: 15 },
    { word: "just", xp: 15 }, { word: "know", xp: 15 }, { word: "take", xp: 15 }, { word: "people", xp: 25 }, { word: "into", xp: 15 }, { word: "year", xp: 15 },
    { word: "good", xp: 15 }, { word: "some", xp: 15 }, { word: "could", xp: 20 }, { word: "them", xp: 15 }, { word: "other", xp: 20 }, { word: "than", xp: 15 },
    { word: "then", xp: 15 }, { word: "look", xp: 15 }, { word: "only", xp: 15 }, { word: "come", xp: 15 }, { word: "over", xp: 15 }, { word: "think", xp: 20 },
    { word: "also", xp: 15 }, { word: "back", xp: 15 }, { word: "after", xp: 20 }, { word: "work", xp: 15 }, { word: "first", xp: 20 },
    { word: "well", xp: 15 }, { word: "even", xp: 15 }, { word: "want", xp: 15 }, { word: "because", xp: 35 }, { word: "these", xp: 20 }, { word: "give", xp: 15 },
    { word: "most", xp: 15 }, { word: "food", xp: 15 }, { word: "cozy", xp: 15 }, { word: "warm", xp: 15 },
    { word: "flask", xp: 20 }, { word: "salad", xp: 25 }, { word: "glad", xp: 15 }, { word: "hall", xp: 15 }, { word: "dash", xp: 15 }, { word: "lake", xp: 15 },
    { word: "shall", xp: 20 }, { word: "jade", xp: 15 }, { word: "half", xp: 15 }, { word: "keys", xp: 15 },
    { word: "tall", xp: 15 }, { word: "ball", xp: 15 }, { word: "small", xp: 25 }, { word: "something", xp: 50 }, { word: "of", xp: 5 }, { word: "dog", xp: 15 },
    { word: "cat", xp: 10 }, { word: "meow", xp: 15 }
  ],

  "java": [
    { word: "System.out.println", xp: 150 }, { word: "final", xp: 25 }, { word: "int", xp: 10 }, { word: "object", xp: 40 },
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


