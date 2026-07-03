import type { GameTurns } from "./data.ts";
import { WINNING_COMBINATIONS } from "./data";

const initialGameBoard: (string | null)[][] = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export default function deriveGameBoard(turns: GameTurns[]){

    let gameBoard = [...initialGameBoard.map((innerArray) => [...innerArray])];

    for (const turn of turns) {
        const { square, player } = turn;
        const { row, col } = square;

        gameBoard[row][col] = player;
    }

    let winner;

    for (const combination of WINNING_COMBINATIONS){
        const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
        const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
        const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

        if(firstSquareSymbol && firstSquareSymbol == secondSquareSymbol && firstSquareSymbol == thirdSquareSymbol){
            winner = firstSquareSymbol;
        }
    }

    const updatedGameState = {
        board: gameBoard ,
        winner: winner 
    }
    return updatedGameState
}

