import {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom';
import ticTacToeSvg from '../assets/tic-tac-toe-home.svg';
import usePlayerStore from '../store/playerStore';

export default function Home() {

    const player1 = usePlayerStore(state => state.player1);
    const player2 = usePlayerStore(state => state.player2);
    const setPlayer1 = usePlayerStore(state => state.setPlayer1);
    const setPlayer2 = usePlayerStore(state => state.setPlayer2);

    const navigate = useNavigate();

    const handleSubmit = () => {
        navigate('/game')
    }

  return (
    <div className='w-screen h-screen bg-yellow-700'>
        <div className='w-full h-full grid grid-cols-2'>
            <div className='flex justify-center items-center'>
                <div className='flex flex-col gap-8 pl-8'>
                    <h1 className='text-8xl primary-font cursor-default select-none'>TIC TAC TOE</h1>
                    <div className='inline-block cursor-default select-none'>
                        <label 
                            className='text-2xl p-2 secondary-font cursor-default select-none'
                            htmlFor="player1"
                        >
                            Enter player1 Name:
                        </label>
                        <input 
                            value={player1.name} 
                            onChange={(e)=>setPlayer1(e.target.value)} 
                            className='text-2xl p-2 secondary-font max-w-min w-72 border border-transparent border-b-black' 
                            type="text" 
                            name="player1" 
                            id="player1" 
                        />
                    </div>
                    <div className='inline-block cursor-default select-none'>
                        <label 
                            className='text-2xl p-2 secondary-font cursor-default select-none' 
                            htmlFor="player2"
                        >
                            Enter player2 Name:
                        </label>
                        <input 
                            value={player2.name} 
                            onChange={(e)=>setPlayer2(e.target.value)} 
                            className='text-2xl p-2 secondary-font max-w-min w-72 border border-transparent border-b-black' 
                            type="text" 
                            name="player2" 
                            id="player2" 
                        />
                    </div>
                    <div className='flex justify-center'>
                        <button 
                            className='border-4 border-black w-fit p-2 font-bold hover:bg-amber-950 hover:text-gray-100 transition-all delay-300 cursor-default select-none'
                            onClick={handleSubmit}
                        >
                                Start game
                        </button>
                    </div>
                </div>
            </div>
            <div className='flex justify-center items-center cursor-default select-none'>
                <img 
                    className='w-1/2 cursor-default select-none' 
                    src={ticTacToeSvg} 
                    alt="Tic-Tac-Toe image" 
                />
            </div>
        </div>
    </div>
  )
}
