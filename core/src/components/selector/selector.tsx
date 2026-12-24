import { type FC } from 'react';
import type { WordState } from '../../hb-core/engine';
// import type { WordType } from '../../data/types/wordtypes';

type SelectorProps = {
  type?: WordState;
}

//
//const changeSelectedValue = (type: WordType, n: string) => {
//
//  console.log(`the type: ${type}`);
//  switch (n) {
//    case "java": return type = "java";
//    case "normal": return type = "normal";
//  }
//}
//

export const Selector: FC<SelectorProps> = ({ type }) => {
  return (
    <div className="items-center flex flex-col justify-center p-6">
      <details className='focus:border-hb-orchid'>
        <summary className='flex flex-col justify-center hover:bg-hb-off-white/10 hover:cursor-pointer p-4'>{type?.wordType}</summary>
        <div className="flex flex-col gap-2 p-4">
          <div className='hover:cursor-pointer'>foo</div>
          <div className='hover:cursor-pointer'>bar</div>
          <div className='hover:cursor-pointer'>baz</div>
        </div>
      </details>
    </div>
  );
}
