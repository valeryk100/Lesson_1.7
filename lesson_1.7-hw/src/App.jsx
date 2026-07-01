import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import LikeButton from './LikeButton'
import ColorSwitcher from './ColorSwitcher'
import './App.css'
import CharacterCounter from './CharacterCounter'

function App() {
  return (
    <main>
      <h1> Lesson 1.7 - Homework</h1>
      <h2>Target1</h2>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <LikeButton />  
      </div>
      <br />
       <h2>Target2</h2>
       <ColorSwitcher />
       <br />
       <h2>Target3</h2>
       <CharacterCounter />

    </main>
  )
}

export default App
