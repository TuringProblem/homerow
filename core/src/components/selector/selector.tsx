import type { FC } from 'react';

type SelectorProps = {
  type?: string;
  onClick?: () => string;
}

export const Selector: FC<SelectorProps> = ({ type, onClick }) => {
  return (
    <div className="" onClick={onClick}>
      <p>{type}</p>
    </div>
  );
}
