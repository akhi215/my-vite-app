import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ToDo from './todo'
import Counter from './counter'
import EidEvent from './batsman'
import './App.css'
function App() {

  const time = "90 min"
  return(
    <>
    <EidEvent></EidEvent>
    <Counter></Counter> 
    <ToDo task="eat makhon" done={true} time="2 min"></ToDo>
    <ToDo task="sleep" done={true} time={time}></ToDo>
    <ToDo task="work" done={true}></ToDo>
    <ToDo task="pray" done={true}></ToDo>
    <ToDo task="repeat" done={false}></ToDo>
  </>
  )
  
}

export default App
