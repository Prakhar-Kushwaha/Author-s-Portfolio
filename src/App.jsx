import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header.jsx'
import Intro from './Intro.jsx'
import Reader from './bookReader.jsx'

function App() {
 
  const [darkTheme , setTheme] = useState(true);
  
  return (
    <>
      <Header darkTheme= {darkTheme}  toggleTheme = {()=>setTheme(!darkTheme)}></Header>
      <Intro></Intro>
    </>
  )
}

export default App
