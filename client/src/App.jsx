import { useState , useEffect } from 'react' 
import './App.css'

function App() {
  const [message, setmessage] = useState("")

  useEffect(()=>{
    fetch("http://localhost:4000/api/message")
    .then((res)=> res.json())
    .then((data)=> setmessage(data.message))
    .catch((error)=>{
      console.error("Error fetching message",error)
    })
  },[])

  return (
    <>
       <h1>Welcome to Client side</h1>
       
        <h2>Data {message}</h2>
       
    </>
  )
}

export default App
