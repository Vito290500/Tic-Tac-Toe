import { useState } from "react";

const Player: React.FC<{
  initialPlayerName: string;
  playerSymbol: string;
  isActive: boolean;
  onChangeName: (symbol: string, newName: string) => void;
}> = (props) => {
  const [playerName, setPlayerName] = useState<string>(props.initialPlayerName);
  const [isSelected, setSelected] = useState<boolean>(false);

  function handleSelect() {
    if (isSelected) {
      props.onChangeName(props.playerSymbol, playerName);
    }

    setSelected((editing) => !editing);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setPlayerName(event.target.value);
  }

  return (
    <li className={props.isActive ? "active" : undefined}>
      <span className="player">
        {isSelected ? (
          <input
            type="text"
            value={playerName}
            onChange={handleChange}
            required
          />
        ) : (
          <span className="player-name">{playerName}</span>
        )}

        <span className="player-simbol">{props.playerSymbol}</span>
      </span>
      <button onClick={handleSelect}>{isSelected ? "Save" : "Edit"}</button>
    </li>
  );
};

export default Player;
