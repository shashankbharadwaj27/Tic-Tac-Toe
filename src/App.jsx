import { useState } from 'react'
import './App.css'
import Board from './components/Board';
import Home from './pages/Home';
import { BrowserRouter,Routes, Route } from 'react-router-dom';

function App() {

  return (
    <div className='flex justify-center items-center container bg-yellow-700 min-w-screen min-h-screen'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/game' element={<Board/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
