import React from 'react'
import Button from 'react-bootstrap/Button';
import { useLocation } from 'react-router-dom'
const Details = () => {
    let location=useLocation();
  return (
    <div>
      <h1>Product details</h1>
      <div className='d-flex'>
        <div className='w-50 border-1' ><img src={location.state.image} alt="" /></div>
        <div className='w-50 border-1'>
            <h1>{location.state.title}</h1>
            <p>Category: {location.state.category}</p>
            <h2>₹{location.state.price}</h2>
            <p>{location.state.description}</p>
            <h4 className='text-success'>Rating: {location.state.rating.rate}⭐</h4>
            <p className='text-danger'>In stock:{location.state.rating.count}</p>
            <Button variant="warning">Add to Cart</Button>
            &nbsp;
            <Button  variant="success"> Buy Now</Button>
        </div>
      </div>
    </div>
  )
}

export default Details
