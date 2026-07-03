import { useState } from "react";
import deriveGameBoard from "../gameLogic";
import type { GameTurns } from "../data";

export default function useGameTurn() {
  const [gameTurns, setGameTurns] = useState<GameTurns[]>([]);
  const [activePlayer, setActivePlayer] = useState<string>("X");

  function handleSelect(rowIndex: number, colIndex: number) {
    let currentPlayer = "X";
    if (gameTurns.length > 0 && gameTurns[0].player === "X") {
      currentPlayer = "O";
    }

    const updatedTurns = [
      {
        square: {
          row: rowIndex,
          col: colIndex,
        },
        player: currentPlayer,
      },
      ...gameTurns,
    ];
    setActivePlayer(currentPlayer === "X" ? "O" : "X");
    setGameTurns(updatedTurns);
  }

  const { board, winner } = deriveGameBoard(gameTurns);

  const hasDraw = gameTurns.length === 9 && !winner;

  function handleRematch() {
    setGameTurns([]);
  }

  return {
    board,
    winner,
    hasDraw,
    handleRematch,
    gameTurns,
    activePlayer,
    handleSelect,
  };
}
