/**
export type DisplayType = {
  //** if the levels are higher -> values are "harder" 
  level: number;
  values: string[];
};

export const WORDS_MAP: Record<string, DisplayType> = {
  "simple": { level: 0, values: [] },
  "Code": { level: 1, values: [] }
}

**/

const WORDS = [
  "the", "and", "for", "you", "with", "have", "this", "from", "they", "will",
  "what", "about", "which", "when", "make", "like", "time", "just", "know", "take",
  "people", "into", "year", "good", "some", "could", "them", "other", "than", "then",
  "look", "only", "come", "over", "think", "also", "back", "after", "work", "first",
  "well", "even", "want", "because", "these", "give", "most", "food", "cozy", "warm",
  "flask", "salad", "glad", "hall", "dash", "lake", "shall", "jade", "half", "keys",
]


export const pickWord = (r: number, previous?: string): string => {

  const pool = previous ? WORDS.filter((w) => w !== previous) : WORDS;

  return pool[Math.floor(r * pool.length)];
}


