import React, { useEffect } from 'react'
import { useState } from 'react'
import Card from './Card'
import axios from"axios"
import product from '../../../Backend/models/product'
export default function Form() {
const [data,setData]=useState({
    pname:'',
    pprice:0,
    pimage:''
})
const[products,setProducts]=useState([])
//spread operator...
const handleChange=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
}
const handleSubmit=async()=>{
   try {
    const res=await axios.post("http://localhost:5000/api/add",data)
    console.log(res)
alert("data added")
   } catch (error) {
    console.log(error)
    alert(error)
   }
}
const fetchData =async()=>{
try {
    const dt=await axios.get("http://localhost:5000/api/ret")
    setProducts(dt.data.data)
    console.log(dt)
} catch (error) {
   console.log(error) 
}
}
useEffect(()=>fetchData,[product])
//map function
//[].map(arrow function ()=>(design))
  return (
    <div>
    
        <label >Name:</label>
        <input type="text" placeholder='product name'
        name='pname'
        onChange={handleChange}
        value={data.pname}
        />
        <br/>
        <label >Image</label>
         <input type="text" placeholder='Image'
         name='pimage'
         onChange={handleChange}
        value={data.pimage} />
          <br/>
         <label >Price</label>
         <input type="number" placeholder='Price'
         name='pprice' 
         onChange={handleChange}
        value={data.pprice}/>
         <br/>
<button onClick={handleSubmit}>Submit </button>
    <div style={{display:'flex',gap:'10px',justifyContent:'center'}}>

        {products.map((prod,idx)=>(
<Card key={idx} image={prod.pimage} name={prod.pname} price={prod.pprice} pid={prod._id}/>
))}
    </div>
    </div>
  )
}


import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {

  const [data, setData] = useState({
    pname: '',
    pprice: 0,
    pimage: ''
  })

  const [products, setProducts] = useState([])

  // Inline CSS
  const styles = {
    container: {
      minHeight: '100vh',
      padding: '40px 20px',
      background: 'linear-gradient(135deg, #141e30, #243b55)',
      fontFamily: 'Arial, sans-serif',
      color: '#fff',
      boxSizing: 'border-box'
    },

    heading: {
      textAlign: 'center',
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#f1c40f',
      marginBottom: '30px',
      letterSpacing: '1px'
    },

    formBox: {
      maxWidth: '450px',
      margin: 'auto',
      padding: '30px',
      background: '#ffffff',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      color: '#263238'
    },

    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: 'bold',
      fontSize: '15px',
      color: '#34495e'
    },

    input: {
      width: '100%',
      padding: '12px',
      marginBottom: '20px',
      border: '1px solid #ccd1d1',
      borderRadius: '8px',
      fontSize: '15px',
      outline: 'none',
      boxSizing: 'border-box',
      background: '#f8f9fa'
    },

    button: {
      width: '100%',
      padding: '13px',
      background: 'linear-gradient(135deg, #6a11cb, #2575fc)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '17px',
      fontWeight: 'bold',
      cursor: 'pointer',
      boxShadow: '0 5px 15px rgba(37,117,252,0.3)'
    },

    productHeading: {
      textAlign: 'center',
      marginTop: '50px',
      marginBottom: '25px',
      fontSize: '28px',
      color: '#f1c40f'
    },

    productContainer: {
      display: 'flex',
      gap: '25px',
      justifyContent: 'center',
      flexWrap: 'wrap',
      padding: '20px'
    }
  }

  // Handle input changes
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  // Submit product
  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/add",
        data
      )

      console.log(res)
      alert("Data added")

      fetchData()

      setData({
        pname: '',
        pprice: 0,
        pimage: ''
      })

    } catch (error) {
      console.log(error)
      alert(error)
    }
  }

  // Fetch products
  const fetchData = async () => {
    try {
      const dt = await axios.get(
        "http://localhost:5000/api/ret"
      )

      setProducts(dt.data.data)
      console.log(dt)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>
        Product Management System
      </h1>

      <div style={styles.formBox}>

        <h2 style={{
          textAlign: 'center',
          color: '#6a11cb',
          marginBottom: '25px'
        }}>
          Add New Product
        </h2>

        <label style={styles.label}>
          Product Name
        </label>

        <input
          style={styles.input}
          type="text"
          placeholder="Enter product name"
          name="pname"
          onChange={handleChange}
          value={data.pname}
        />

        <label style={styles.label}>
          Product Image
        </label>

        <input
          style={styles.input}
          type="text"
          placeholder="Enter image URL"
          name="pimage"
          onChange={handleChange}
          value={data.pimage}
        />

        <label style={styles.label}>
          Product Price (₹)
        </label>

        <input
          style={styles.input}
          type="number"
          placeholder="Enter product price"
          name="pprice"
          onChange={handleChange}
          value={data.pprice}
        />

        <button
          style={styles.button}
          onClick={handleSubmit}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.03)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          + Add Product
        </button>

      </div>

      <h2 style={styles.productHeading}>
        Our Products
      </h2>

      <div style={styles.productContainer}>

        {products.map((prod, idx) => (

          <Card
            key={idx}
            image={prod.pimage}
            name={prod.pname}
            price={prod.pprice}
            pid={prod._id}
          />

        ))}

      </div>

    </div>
  )
}
