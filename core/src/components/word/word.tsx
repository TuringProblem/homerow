import { type FC } from "react";
import type { WordState } from "../../hb-core/engine";

/**
* Author: TuringProblem : @ 20261221 19:01
*
* Type defitions:
* ==============
* Word: String
* pos: number 
* missed: boolean
* errors: number 
**/

type WordProps = {
  state: WordState;
  className?: string;
}

export const Word: FC<WordProps> = ({ state, className }) => {
  const { word, pos, missed, errors } = state;

  return (
    <div className={`flex p-4 justify-center ${className}`} aria-label={word} aria-live="polite" >
      {[...word].map((ch, i) => {
        const cls = ["tile"];


        if (i < pos) cls.push("typed");
        if (i === pos) cls.push("current");
        if (i === pos && missed) cls.push("miss");

        const key = i === pos ? `${i}-${errors}` : String(i);
        console.log(`ch: ${ch}\n i: ${i}\ncls: ${cls}\nkey: ${key}`);

        return <span key={key} className={`${cls.join(" ")} p-4`}>{ch}</span>;
      })}
    </div>
  );
}

