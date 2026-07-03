import { useState } from "react";

export default function useScore() {
  const [scoreBoard, setScoreBoard] = useState({ X: 0, O: 0 });

  function incrementScore(winner: "X" | "O") {
    setScoreBoard((prevScore) => {
      return {
        ...prevScore,
        [winner]: prevScore[winner] + 1,
      };
    });
  }
  return {
    scoreBoard,
    incrementScore,
  };
}
