import { useEffect, useReducer } from "react";
import { newWord, press, type WordState } from "./hb-core/engine";
import { pickWord } from "./data/words/words";

type AppState = {
  current: WordState;
  count: number;
  streak: number;
  started: boolean;
};

type Action = { type: "key"; key: string; r: number };

const reducer = (s: AppState, a: Action): AppState => {
  const { state, done } = press(s.current, a.key);
  if (!done) return { ...s, current: state, started: true };

  return {
    current: newWord(pickWord(a.r, state.word)),
    count: s.count + 1,
    streak: state.errors === 0 ? s.streak + 1 : 0,
    started: true,
  };
}

const initial: AppState = {
  current: newWord(pickWord(Math.random())),
  count: 0,
  streak: 0,
  started: false,
};

export const App = () => {
  const [s, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      dispatch({ type: "key", key: e.key.toLowerCase(), r: Math.random() });
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="stage">
      <Word key={s.count} state={s.current} />
      <p className={s.started ? "hint hidden" : "hint"}>Start typing</p>
      <p className="stats">
        <span><strong>{s.count}</strong> words</span>
        <span><strong>{s.streak}</strong> perfect in a row</span>
      </p>
    </main>
  );
}

const Word = ({ state }: { state: WordState }) => {
  const { word, pos, missed, errors } = state;

  return (
    <div className="word" aria-label={word} aria-live="polite">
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

export default App;
