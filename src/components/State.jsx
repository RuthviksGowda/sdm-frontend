import React from 'react'
import { use} from 'react'
import { useState, useEffect } from 'react'
 

export default function State() {
     //const [state,setstate]=useState(IV)
   const[text, setText]=useState("MERN")
   const[num, setNum]=useState(0)
   const[isDark, setIsDark]=useState(false)

   const addNum =()=>{
    setNum(num+1)
   }
   const subNum=()=>{
    setNum(num-1)
   }
   //ternry operator
   //condition ? true block:false block
   //useEffect(function,[dependence array])
   useEffect(()=>{
console.log("hi this is useEffect")
   },[num,isDark])
       return (
    <div style={{
        backgroundColor:isDark?"black" : "white"
    }}>
        <p>{text}</p>
        <button onClick={()=>setText("kkb express" )}>change text</button>
        <br/>
        <button onClick={addNum}>+</button>
        <p>{num}</p>
        <button onClick={subNum}>-</button>
        <button onClick={()=>setIsDark(!isDark)}>toggle</button>
        </div>
  )
}

