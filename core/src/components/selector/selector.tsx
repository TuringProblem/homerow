import type { FC } from 'react';
import type { AppState } from '../../App';
import { Word } from '../word';

type SelectorProps = {
  state: AppState;
  type?: string;
}

export const Selector: FC<SelectorProps> = ({ state }) => {
  return (
    <div className="">
      <Word key={state.count} state={state.current} />
    </div>
  );
}
