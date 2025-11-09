import { create } from "zustand";
import { persist } from "zustand/middleware";

const boardStore = (set) => ({
    board : [[null,null,null],[null,null,null],[null,null,null]],
    turn : "X",
    setTurn : () => {
        set((state) => ({
            turn : state.turn === "X" ? "O" : "X"
        }))
    },
    setBoard : (move, row, col) => {
        set((state) => {
            const newBoard = state.board.map((r,i) => 
                i === row ? r.map((c,j) => (j === col ? move : c )) : r 
            );
            return {board : newBoard};
        });
    },
    resetTurn : () => set({
        turn : "X"
    }),
    resetBoard : () => set({
        board : [
            [null, null, null],
            [null, null, null],
            [null, null, null]
        ],
    })
})

const useBoardStore = create(persist(boardStore));

export default useBoardStore;