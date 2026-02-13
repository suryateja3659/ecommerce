import React, { createContext, useEffect, useState } from 'react'
import {Button,Card} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Shimmer from "./Shimmer"
import notFound from "../assets/images/product_not_found.jpeg"
const Cards = () => {
    let navigate=useNavigate()
    let [search,setSearch]=useState("")
    let [products,setProducts]=useState([])
    let [filter,setFilter]=useState([])
      useEffect(()=>{
    let func=async ()=>{
    let api=await fetch("https://fakestoreapi.com/products")
    let data=await api.json()
    setProducts(data)
  setFilter(data)}
    func()
  },[])
  
    let dropSearch=(e)=>{
      let filterdata= products.filter(pro=>pro.category.toLowerCase()===(e.target.value.toLowerCase()))
      if(e.target.value==="all")
      {
        setFilter(products)
      }
      else{
      setFilter(filterdata)
      }
    }
    let filteredCategory=[...new Set(products.map(product=>product.category))]
    let handleSearch=()=>{
      let filteredProducts=filter.filter(pro=>pro.title.toLowerCase().includes(search.toLowerCase()))
      setFilter(filteredProducts)
    }
    let content;
    if (products.length===0){
      content=<Shimmer/>
    }
    else if(search!=="" && filter.length===0){
      content=<img src={notFound}/>
    }
    else{
      content=<div className='d-flex flex-wrap gap-4 justify-content-center'>
          {/* {filter.length===0 && <p className='text-danger'>Product not found</p>} */}
               {filter.map(product=>{
        return(
          
            <Card key={product.id} style={{ width: '18rem' }}>
      <Card.Img className='w-50 h-50 object-fit-contain d-block m-auto' variant="top" src={product.image} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
         {product.description}
        </Card.Text>
        <Button variant="success" onClick={()=>{navigate("/details",{state:product})}}>More Details</Button>
      </Card.Body>
      <button id="wish"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-heart" viewBox="0 0 16 16">
  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
</svg></button>
    </Card>
    
        )
    })}
        </div>
    }
  return (
    <div className='mt-5'>
      <div className='d-flex gap-4 justify-content-between'>
        <h1>See More Products</h1>
      <div className='d-flex gap-4'>
        <select name="" id="" className='rounded' onChange={dropSearch}>
         <option value="all">All Categories</option>
        {filteredCategory.map((pro,index)=><option key={index}>{pro}</option>)}
      </select>
      <input className='rounded' type="text"  placeholder='Search Products' onChange={(e)=>setSearch(e.target.value)}/>
      <Button onClick={handleSearch}>Search</Button></div>
       
      </div>
      <br />
        
        {content}
    </div>
  )
}

export default Cards
