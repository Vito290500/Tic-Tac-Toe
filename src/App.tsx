import "./App.css";
import useChangeName from "./Hooks/useChangeName.tsx";
import { useEffect } from "react";
import useScore from "./Hooks/useScore.tsx";

import Header from "./components/Header";
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log.tsx";
import GameOver from "./components/GameOver.tsx";
import ScoreBoard from "./components/ScoreBoard.tsx";
import useGameTurn from "./Hooks/useGameTurn.tsx";

function App() {
  const { namePlayers, handlePlayerNameChange } = useChangeName();
  const { board, winner, hasDraw, handleRematch, gameTurns, activePlayer, handleSelect } = useGameTurn();
  const { scoreBoard, incrementScore } = useScore();

  useEffect(() => {
    if (winner) {
      incrementScore(winner as "X" | "O");
    }
  }, [winner, incrementScore]);

  const winnerName = winner ? namePlayers[winner as "X" | "O"] : undefined;

  return (
    <>
      <Header />
      <main>
        <ScoreBoard scores={scoreBoard} />

        <div id="game-container">
          <ol id="players" className="highlight-player">
            <Player
              initialPlayerName={namePlayers["X"]}
              playerSymbol="X"
              isActive={activePlayer === "X"}
              onChangeName={handlePlayerNameChange}
            />
            <Player
              initialPlayerName={namePlayers["O"]}
              playerSymbol="O"
              isActive={activePlayer === "O"}
              onChangeName={handlePlayerNameChange}
            />
          </ol>
          {(winner || hasDraw) && (
            <GameOver winner={winnerName} handleRematch={handleRematch} />
          )}
          <GameBoard onSelectSquare={handleSelect} board={board} />
        </div>
        <Log turns={gameTurns} />
      </main>
    </>
  );
}

export default App;
