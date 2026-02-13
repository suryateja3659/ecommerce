import React from 'react'
import "./loader.css"
const Loader = () => {
  return (
    <div style={{height:"100vh",backgroundColor:"black"}} className='d-flex justify-content-center align-items-center'>
      <h1 className='danger'>Logging Out</h1><span className="loader"></span>
    </div>
  )
}

export default Loader
