import React from 'react'
import Navbar from './components/Navbar'
import { useContext } from 'react'
import { Theme } from './context/ThemeContext'

const App = () => {
  const {lightMode} = useContext(Theme);
  return (
    <div className = {lightMode ? "h-screen bg-white p-1 text-white" : "h-screen bg-black p-1 text-black"}>
      <Navbar />
    </div>
  )
}

export default App
