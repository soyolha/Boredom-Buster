import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [advice, setAdvice] = useState("");
  
  useEffect(() => {
    getAdvice();
  }, [])

    const getAdvice = async() => {
    const response = await fetch("https://bored.api.lewagon.com/api/activity/")
    const data = await response.json()
    setAdvice(data.activity)
  }

  return (
    <>
    <div className='container'>
       <h2>Boredom Buster</h2>
       <p>{advice}</p>
       <button className='btn' onClick={getAdvice}> Surprise Me </button>
    </div>
    </>
  )
}

export default App;
