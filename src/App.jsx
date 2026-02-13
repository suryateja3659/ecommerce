import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter ,Routes, Route, Outlet} from "react-router-dom"
import NavBar from "./components/NavBar"
import Banner from './components/Banner';
import About from './components/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Cards from './components/Cards';
import Details from './pages/Details';
import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Wishlist from './pages/Wishlist';
import Layout from './layout/Layout';
import Cart from './pages/Cart';
let App=()=>{
 
  return(
    //dummy
    // <NavBar search={search} setSearch={setSearch} />
    // <Routes>
    // <Route path="/" element={<><Banner/> <Cards/></>}></Route>
    // <Route path="/about" element={<About/>}></Route>
    // <Route path="/login" element={<Login/>}></Route>
    // <Route path="/register" element={<Register/>}></Route>
    // <Route path="/details" element={<Details/>}></Route>
    // <Route path="/wishlist" element={<Wishlist/>}></Route>
    // </Routes>
    // <Footer></Footer>
  <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
      <Route path="/" element={<><Banner/><Cards/><About/></>}></Route>
      <Route path="/wishlist" element={<Wishlist/>}></Route>
      <Route path="/cart" element={<Cart/>}></Route>
      </Route>
      <Route path="/login" element={<Login/>}></Route>
    <Route path="/register" element={<Register/>}></Route>
    <Route path="/details" element={<Details/>}></Route>
    </Routes>
  </BrowserRouter>
    

  )
}
export default App