import { create } from "zustand";
import { persist } from "zustand/middleware";

const playerStore = (set) => ({
    player1 : {
        name : "Player 1",
        symbol : "X"
    },
    player2 : {
        name : "Player 2",
        symbol : "O"
    },
    setPlayer1: (playerName) => {
        set((state) => ({
            player1 : {...state.player1, name : playerName}
        }))
    },
    setPlayer2 : (playerName) => {
        set((state) => ({
            player2 : {...state.player2, name : playerName}
        }))
    },
    resetPlayers : () =>{
        set((state) => ({
            player1 : {...state.player1, name : "Player 1"},
            player2 : {...state.player2, name : "Player 2"}
        }))
    }
})

const usePlayerStore = create(persist(playerStore));

export default usePlayerStore;