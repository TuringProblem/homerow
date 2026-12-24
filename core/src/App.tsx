import { useEffect, useReducer } from "react";
import { newWord, press, type WordState } from "./hb-core/engine";
import { pickWords } from "./data/";
import { Word } from "./components/";
import logo from "./assets/homerow-mark.svg";
import { Selector } from "./components/selector";
// import type { WordType } from "./data/types/wordtypes";

export type AppState = {
  current: WordState;
  count: number;
  streak: number;
  started: boolean;
};

type Action = { type: "key"; key: string; r: number; wordType: string };

const reducer = (s: AppState, a: Action): AppState => {
  const { state, done } = press(s.current, a.key);



  if (!done) return { ...s, current: state, started: true };

  return {
    current: newWord(pickWords(a.r, state.word, a.wordType)),
    count: s.count + 1,
    streak: state.errors === 0 ? s.streak + 1 : 0,
    started: true,
  };
}

const initial: AppState = {
  current: newWord(pickWords(Math.random(), "", "normal")),
  count: 0,
  streak: 0,
  started: false,
};

export const App = () => {
  // AppState for reducer && initial
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      dispatch({ type: "key", key: e.key.toLowerCase(), r: Math.random(), wordType: "normal" });
    }

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);


  return (
    <div className="flex flex-col min-h-screen bg-hb-bg">
      {/**Switch this header with the header component**/}
      <header className="sticky top-0 flex items-center justify-between h-16 px-6 border-b border-white/10">
        <div className="hover:cursor-pointer">
          <img src={logo} width={40} height={40} />
        </div>
      </header>

      <main className="flex flex-col items-center justify-center">
        <div className="flex flex-col gap-4 justify-center">
          <div className="p-4"  >
            <Word key={state.count} state={state.current} className="text-white rounded-md" />
            <p className={state.started ? "hint hidden" : "hint"}>Start typing</p>
          </div>
          <Selector type={state.current} />
          <p className="stats">
            <span><strong>{state.count}</strong> words</span>
            <span><strong>{state.streak}</strong> perfect in a row</span>
          </p>
        </div>
      </main>

      {/**Switch this footer with the footer component**/}
      <footer>Created by <a href="https://github.com/TuringProblem">TuringProblem</a></footer>
    </div>
  );
}

export default App;
