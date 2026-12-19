import React from 'react'
import axios from 'axios'
export default function Card({image, name, price, pid}) {
    const stl ={backgroundColor:'pink',
        color:'red',
        height:'200px',
        width:'200px',
        border:'2px solid black'
    }
    const handeleDelete=async(idd)=>{
      try {
      const del=await axios.delete(`http://localhost:5000/api/delete/${idd}`)
        console.log(del)
      } catch (error) {
       console.log(error) 
      }
    }

  return (
    <div style={stl}>
        <img src={image}
         alt="" style={{ height:'120px',width:'200px'}}/>
        <h3>{name}</h3>
        <h5>{price}</h5>
        <button onClick={()=>handeleDelete(pid)}>delete</button>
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
      padding: '45px 25px',
      background: 'linear-gradient(135deg, #0f172a, #172554, #134e4a)',
      fontFamily: "'Segoe UI', sans-serif",
      color: '#ffffff',
      boxSizing: 'border-box'
    },

    heading: {
      textAlign: 'center',
      fontSize: '38px',
      fontWeight: '800',
      color: '#5eead4',
      marginBottom: '12px',
      letterSpacing: '1.5px',
      textShadow: '0 4px 15px rgba(94,234,212,0.2)'
    },

    subtitle: {
      textAlign: 'center',
      color: '#cbd5e1',
      fontSize: '16px',
      marginBottom: '40px'
    },

    formBox: {
      maxWidth: '480px',
      margin: 'auto',
      padding: '35px',
      background: 'linear-gradient(145deg, #ffffff, #f1f5f9)',
      borderRadius: '20px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
      color: '#1e293b',
      border: '1px solid rgba(255,255,255,0.5)'
    },

    formHeading: {
      textAlign: 'center',
      color: '#0f766e',
      fontSize: '25px',
      fontWeight: '700',
      marginBottom: '30px'
    },

    label: {
      display: 'block',
      marginBottom: '9px',
      fontWeight: '600',
      fontSize: '14px',
      color: '#334155'
    },

    input: {
      width: '100%',
      padding: '14px 15px',
      marginBottom: '22px',
      border: '1px solid #cbd5e1',
      borderRadius: '10px',
      fontSize: '15px',
      outline: 'none',
      boxSizing: 'border-box',
      background: '#ffffff',
      color: '#1e293b',
      transition: 'all 0.3s ease'
    },

    button: {
      width: '100%',
      padding: '15px',
      background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '10px',
      fontSize: '17px',
      fontWeight: '700',
      cursor: 'pointer',
      boxShadow: '0 8px 20px rgba(20,184,166,0.3)',
      transition: 'all 0.3s ease',
      letterSpacing: '0.5px'
    },

    productSection: {
      maxWidth: '1200px',
      margin: '60px auto 0'
    },

    productHeading: {
      textAlign: 'center',
      marginBottom: '12px',
      fontSize: '30px',
      fontWeight: '700',
      color: '#5eead4',
      letterSpacing: '1px'
    },

    productSubtitle: {
      textAlign: 'center',
      color: '#cbd5e1',
      marginBottom: '30px',
      fontSize: '15px'
    },

    productContainer: {
      display: 'flex',
      gap: '30px',
      justifyContent: 'center',
      flexWrap: 'wrap',
      padding: '20px'
    },

    emptyMessage: {
      textAlign: 'center',
      color: '#cbd5e1',
      fontSize: '16px',
      padding: '30px'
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

      {/* Header */}
      <h1 style={styles.heading}>
        PRODUCT MANAGEMENT
      </h1>

      <p style={styles.subtitle}>
        Manage your products with simplicity and style
      </p>

      {/* Product Form */}
      <div style={styles.formBox}>

        <h2 style={styles.formHeading}>
          + Add New Product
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
          onFocus={(e) => {
            e.currentTarget.style.border = '1px solid #0d9488'
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(13,148,136,0.12)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.border = '1px solid #cbd5e1'
            e.currentTarget.style.boxShadow = 'none'
          }}
        />

        <label style={styles.label}>
          Product Image URL
        </label>

        <input
          style={styles.input}
          type="text"
          placeholder="Enter product image URL"
          name="pimage"
          onChange={handleChange}
          value={data.pimage}
          onFocus={(e) => {
            e.currentTarget.style.border = '1px solid #0d9488'
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(13,148,136,0.12)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.border = '1px solid #cbd5e1'
            e.currentTarget.style.boxShadow = 'none'
          }}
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
          onFocus={(e) => {
            e.currentTarget.style.border = '1px solid #0d9488'
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(13,148,136,0.12)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.border = '1px solid #cbd5e1'
            e.currentTarget.style.boxShadow = 'none'
          }}
        />

        <button
          style={styles.button}
          onClick={handleSubmit}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 12px 25px rgba(20,184,166,0.4)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(20,184,166,0.3)'
          }}
        >
          + Add Product
        </button>

      </div>

      {/* Products Section */}
      <div style={styles.productSection}>

        <h2 style={styles.productHeading}>
          OUR PRODUCTS
        </h2>

        <p style={styles.productSubtitle}>
          Explore your available products
        </p>

        <div style={styles.productContainer}>

          {products.length > 0 ? (

            products.map((prod, idx) => (

              <Card
                key={idx}
                image={prod.pimage}
                name={prod.pname}
                price={prod.pprice}
                pid={prod._id}
              />

            ))

          ) : (

            <p style={styles.emptyMessage}>
              No products available. Add your first product!
            </p>

          )}

        </div>

      </div>

    </div>
  )
}
