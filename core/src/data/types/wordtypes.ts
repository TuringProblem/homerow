export type CodeType =
  | "java"
/**
  | "python"
  | "c"
  | "c++"
  **/

export type NormalType =
  | "normal"
/**
  | "punctuations"
  **/

export type WordType =
  | NormalType
  | CodeType
