import React from 'react'
import {useNavigate} from "react-router-dom"
export default function Home() {
  const nav=useNavigate();
  return (
    <div>this is my code
      <button onClick={()=>nav("/sdm") }>About</button>
      <button onClick={()=>nav("/img")}>Products</button>
      <button onClick={()=>nav("/set")}>State</button>
       <button onClick={()=>nav("/for")}>Form</button>
    </div>
  )
}
 
 