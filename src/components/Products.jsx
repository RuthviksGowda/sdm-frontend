import React from 'react'
import Card from './Card'
import ScreenImg from '../assets/image.png'
import { useNavigate } from 'react-router-dom'
export default function Products() {
  const nav=useNavigate()
    const product={
     display:"flex",
     gap:"10px"
    }
  return (
   
    <div style={product}>
      <button onClick={()=>nav("/sdm")}>About</button>
       <button onClick={()=>nav("/")}>Home</button>   
    <Card  image={ScreenImg}  name={"screen"}  price={"10"}/>
    <Card image={ScreenImg}  name={"screen"}  price={"10"}/>
    <Card image={ScreenImg}  name={"screen"}  price={"10"}/>
    <Card image={ScreenImg}  name={"screen"}  price={"10"}/>
    </div>
    
    

  )
}
