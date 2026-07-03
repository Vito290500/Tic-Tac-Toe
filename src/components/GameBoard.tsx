const GameBoard: React.FC<{
  onSelectSquare: (rowIndex: number, colIndex: number) => void;
  board: (string | null)[][];
}> = (props) => {
  return (
    <ol id="game-board">
      {props.board.map((row, rowIndex: number) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex: number) => (
              <li key={colIndex}>
                <button
                  onClick={() => props.onSelectSquare(rowIndex, colIndex)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
};

export default GameBoard;
