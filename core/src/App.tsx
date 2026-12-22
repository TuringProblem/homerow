import { useEffect, useReducer } from "react";
import { newWord, press, type WordState } from "./hb-core/engine";
import { pickWord } from "./data/words/words";
import { Word } from "./components/";
import logo from "./assets/homerow-mark.svg";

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
    <div className="flex flex-col gap-16 min-h-screen bg-hb-bg">
      <header>
        <img src={logo} />
      </header>

      <main className="flex flex-col justify-center ">
        <div className="flex flex-col gap-4">
          <div className="p-4"  >
            <Word key={s.count} state={s.current} className="text-white rounded-md" />
            <p className={s.started ? "hint hidden" : "hint"}>Start typing</p>
          </div>

          <p className="stats">
            <span><strong>{s.count}</strong> words</span>
            <span><strong>{s.streak}</strong> perfect in a row</span>
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
