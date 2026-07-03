const ScoreBoard: React.FC<{ scores: { X: number; O: number } }> = (props) => {
  return (
    <div className="ScoreBoard">
      <p className="Score-style">Score Player 1: {props.scores["X"]}</p>
      <p className="Score-style">Score Player 2: {props.scores["O"]}</p>
    </div>
  );
};

export default ScoreBoard;
