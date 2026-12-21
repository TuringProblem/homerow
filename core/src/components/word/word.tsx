import { type FC } from "react";
import type { WordState } from "../../hb-core/engine";

type WordProps = {
  state: WordState;
  className?: string;
}

export const Word: FC<WordProps> = ({ state, className }) => {
  const { word, pos, missed, errors } = state;

  return (
    <div className={`word ${className}`} aria-label={word} aria-live="polite" >
      {[...word].map((ch, i) => {
        const cls = ["tile"];

        if (i < pos) cls.push("typed");
        if (i === pos) cls.push("current");
        if (i === pos && missed) cls.push("miss");

        const key = i === pos ? `${i}-${errors}` : String(i);
        return <span key={key} className={cls.join(" ")}>{ch}</span>;
      })}
    </div>
  );
}

