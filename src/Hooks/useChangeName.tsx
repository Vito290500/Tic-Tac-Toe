import { useState } from "react";

interface PlayerNames {
  [symbol: string]: string;
}

export default function useChangeName() {
  const [namePlayers, setNamePlayers] = useState<PlayerNames>({
    X: "Player 1",
    O: "Player 2",
  });

  function handlePlayerNameChange(
    playerSymbol: string,
    newNamePlayers: string,
  ) {
    setNamePlayers((prevNamePlayers) => {
      return {
        ...prevNamePlayers,
        [playerSymbol]: newNamePlayers,
      };
    });
  }

  return {
    namePlayers,
    handlePlayerNameChange,
  };
}
