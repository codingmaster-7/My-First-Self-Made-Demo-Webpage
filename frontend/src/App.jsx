import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  axios.get('http://localhost:5000/api/jokes').then((response)=>{
    setJokes(response.data);
  }).catch((err)=>{
     console.log(`Connection Failed ${err}`);
  });

  return (
    <>
      <h1>Welcome !!!</h1>
      <h2>{`${jokes.length} : JOKES`}</h2>
      {jokes.map((joke,index)=>(
         <div key={index}>
            <p>{joke.id}</p>
            <p>{joke.type}</p>
            <p>{joke.joke}</p>
         </div>
      ))}
    </>
  )
}

export default App
