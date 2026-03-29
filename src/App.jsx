

import { useState } from 'react'
import './App.css'
import Models from './components/NavBar/Models'
import NavBar from './components/NavBar/NavBar'

function App() {

  const [age, setAge] = useState(200);

  console.log(age);
  // const handleAge = (age) => {
  //   console.log(age);
  // }
  
  return (
    <>
      <NavBar />
      <Models age={age} setAge={setAge}></Models>
      
      
    </>
  )
}

export default App
