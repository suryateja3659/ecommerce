import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import "./register.css"
import RegisterLoader from '../components/RegisterLoader'
const Register = () => {
  let navigate=useNavigate()
  let [loading,setLoading]=useState(false)
  let [form,setForm]=useState({first_name:"",last_name:"",email:"",phone_num:"",password:"",c_password:""})
  let change=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }
  let registerform= async (e)=>{
    e.preventDefault();
    if(!form.first_name || !form.last_name || !form.email || !form.password || !form.c_password || !form.phone_num)
    {
      alert("all fields are mandatory")
      return
    }
    if(form.password!==form.c_password)
    {
      alert("Password not match")
      return
    }
    try{
      let res=await axios.get(`http://localhost:4040/users?email=${form.email}`)
      console.log(res)
      if(res.data.length>0){
        alert("Email already exists")
        return
      }
      await axios.post(`http://localhost:4040/users`,form)
      setTimeout(()=>{
        setLoading(true)
      },100)
      setTimeout(()=>{
        navigate('/login')
      },1500)
    }
    catch(err){
      console.log(err)
    }
  }
  
  return (
    <>
    {loading?<RegisterLoader/>:<div id="register_page">
      <div id="register_con">
        <form action="" onSubmit={registerform}>
          <img  src="/logo.png" alt="logo" />
          <div id="name_con">
            <input type="text" name="first_name" id="" placeholder='Enter First Name' onChange={change}/>
            <input type="text" name="last_name" id="" placeholder='Enter Last Name' onChange={change}/></div>
          <div id="details_con"
          ><input type="email" name="email" id="" placeholder='Enter Email' onChange={change}/>
          <input type="tel" name="phone_num" id="" placeholder='Enter Phone number' onChange={change}/>
          <button >Register</button></div>
        <div id="password_con"><input type="password" name="password"  placeholder='Enter Password' onChange={change}/> 
        <input type="password"  placeholder='Confirm Password' name="c_password" onChange={change}/></div>
        </form>
        
      </div>
    </div>}
    </>
  )
}

export default Register
