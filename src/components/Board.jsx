import {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import WinnerModal from './WinnerModal';
import usePlayerStore from '../store/playerStore';
import useBoardStore from '../store/boardStore';

export default function Board(){

    const player1 = usePlayerStore(state => state.player1);
    const player2 = usePlayerStore(state => state.player2);
    const board = useBoardStore(state => state.board);
    const turn = useBoardStore(state => state.turn);
    const setTurn = useBoardStore(state => state.setTurn);
    const resetTurn = useBoardStore(state => state.resetTurn);
    const resetBoard = useBoardStore(state => state.resetBoard);
    const setBoard = useBoardStore(state => state.setBoard);
    const resetPlayers = usePlayerStore(state => state.resetPlayers);
    
    const [winner, setWinner] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const handleOpen = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);

    const handleClick = (e)=>{
        const [i,j] = e.target.value.split("-").map(Number);
        if(board[i][j] !== null || winner) return;

        const newBoard = board.map(row => [...row]);
        newBoard[i][j] = turn;
        
        setBoard(turn, i, j);
        if(checkWinner(turn, newBoard)){
            setWinner(turn === player1.symbol ? player1.name : player2.name);
            setTimeout(()=>{
                resetBoard();
                resetPlayers();
                resetTurn();
                handleOpen();
            },300)
            return;
        }
        setTurn();
    }

    const checkWinner = (player,board) => {
        console.log(board)
        
        for(let i=0; i<3; i++){
            if (board[i].every(cell => cell === player)) return true;
        }

        for(let i=0; i<3; i++){
            if (board.every(row => row[i] === player)) return true;
        }

        if(
            (board[0][0] === player && board[1][1] === player && board[2][2] === player) ||
            (board[0][2] === player && board[1][1] === player && board[2][0] === player)
        ){
            return true;
        }
        return false;
    }

    return (
        <div>
            {
                isOpen && (
                    <WinnerModal winner={winner} handleClose={handleClose} />
                )
            }
            <div className='w-full bg-yellow-950 p-4'>
                <p className='text-white'>{player1.name} - X</p> 
            </div>
            <div className='grid grid-cols-3 h-80 w-80 bg-black'>
                {board.map((row, rowIndex) =>(
                    row.map((cell, cellIndex)=>(
                        <button 
                            key={`${rowIndex}-${cellIndex}`} 
                            className='cell border bg-amber-50'
                            onClick={(e)=>handleClick(e)}
                            value = {`${rowIndex}-${cellIndex}`}
                        >
                            {board[rowIndex][cellIndex]}
                        </button>
                    ))
                ))}
            </div>
            <div className='w-full bg-yellow-950 p-4'>
                <p className='text-white'>{player2.name} - O</p> 
            </div>
        </div>
    )
}