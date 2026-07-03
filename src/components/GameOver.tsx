const GameOver: React.FC<{winner: string | undefined, handleRematch: () => void}> = (props) =>{
    return(
        <div id="game-over">
            <h2>Game over!</h2>
            {props.winner && <p>{props.winner} won!</p>}
            {!props.winner && <p>It's a draw!</p>}
            <p>
                <button onClick={props.handleRematch}>Rematch!</button>
            </p>
        </div>
    );
}

export default GameOver;