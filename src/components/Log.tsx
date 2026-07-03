import type{ GameTurns } from "../data.ts";


const Log: React.FC<{ turns: GameTurns[] }> = (props) => {
  return (
    <ol id="log">
      {props.turns.map((turn) => (
        <li key={`${turn.square.row}${turn.square.col}`}>
          {turn.player} selected {turn.square.row},{turn.square.col}
        </li>
      ))}
    </ol>
  );
};

export default Log;