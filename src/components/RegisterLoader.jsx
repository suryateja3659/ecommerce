import React from 'react'
import "./loader.css"
const RegisterLoader = () => {
  return (
    <div style={{height:"100vh",backgroundColor:"black"}} className='d-flex justify-content-center align-items-center'>
      <h1 className='danger'>Registering</h1><span className="loader"></span>
    </div>
  )
}

export default RegisterLoader
