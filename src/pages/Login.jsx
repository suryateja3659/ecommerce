import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import "./login.css"
import LoginLoader from '../components/LoginLoader'
const Login = () => {
  let navigate=useNavigate()
  let [form,setForm]=useState({email:"",password:""})
  let [loading,setLoading]=useState(false)
  let change=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }
  console.log(form)
  let loginform=async (e)=>{
    e.preventDefault();
    if(!form.email || !form.password)
    {
      alert("all fields are mandatory")
      return
    }
    let res=await axios.get(`http://localhost:4040/users?email=${form.email}`)
    if(res.data.length===0){
      alert("user not found")
      return
    }
    let user= res.data[0]
    if(user.password!=form.password){
      alert("password is invalid")
      return
    }
    localStorage.setItem("user",JSON.stringify(user))
    setTimeout(()=>{
      setLoading(true)
    },150)
    setTimeout(()=>{
      setLoading(false)
      navigate('/')
    },2000)
  }
  return (
   <>
   {loading? <LoginLoader/>: <div id="login_page">
      <div id="login_con">
        <form action="" onSubmit={loginform}>
          <img className='logo' src="/logo.png" alt="logo" />
          <input type="email" name="email" placeholder='Enter Your Email address' onChange={change} />
          <input type="password" name="password" placeholder='Enter Your Password' onChange={change}/>
          <button>LOGIN</button>
          <a href="">Forgot Password?</a>
          <p id="exist" onClick={()=>{navigate('/register')}}>Don't have an account</p>
        </form>
      </div>
    </div>}</>
  )
}

export default Login
