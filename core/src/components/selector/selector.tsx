import { type FC } from "react";
import { WORD_TYPES, type WordType } from "../../data";

type SelectorProps = {
  value: WordType;
  onChange: (t: WordType) => void;
};

export const Selector: FC<SelectorProps> = ({ value, onChange }) => (
  <details className="p-6">
    <summary className="hover:bg-hb-off-white/10 hover:cursor-pointer p-4">{value}</summary>
    <div className="flex flex-col gap-2 p-4">
      {WORD_TYPES.map((t) => (
        <button
          key={t}
          className="hover:cursor-pointer"
          onClick={(e) => {
            onChange(t);
            e.currentTarget.blur();
            e.currentTarget.closest("details")?.removeAttribute("open");
          }}
        >
          {t}
        </button>
      ))}
    </div>
  </details>
);
