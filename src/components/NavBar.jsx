import { createContext, useContext, useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link,NavLink, useNavigate } from 'react-router-dom';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Loader from './Loader';

let NavBar=({search,setSearch})=>{
  let [user,setUser]=useState(null)
  let [loading,setLoading]=useState(false)
  let navigate=useNavigate()
  useEffect(()=>{
    let retrievedUser=JSON.parse(localStorage.getItem("user"))
    console.log(retrievedUser)
    setUser(retrievedUser)
  },[])
  let logout = () => {
  setLoading(true)

  setTimeout(()=>{
    localStorage.removeItem("user")
    setUser(null)
  },1000)

  setTimeout(()=>{
    setLoading(false)
    navigate('/')
  },1500)
}
    return (
    <>
    {loading? <Loader/> :<Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <NavLink style={({isActive})=>({color:isActive?"blue":"black"})} className='links' to="/"> <img style={{height:"40px"}}  src="/logo.png" alt="logo" /></NavLink>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
          </Nav>
            <Form.Control
  type="search"
  placeholder="Search products..."
  className="me-2"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>    
            <Button variant="outline-success" >Search</Button>
          <Form className="d-flex">
            <Link to="/cart"><button id="wishlist"> <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-cart2" viewBox="0 0 16 16">
  <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"/>
</svg></button></Link>
           
            <Link to="/wishlist"><button id="wishlist"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-heart" viewBox="0 0 16 16">
  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
</svg></button></Link>
            {user?<DropdownButton
                  as={ButtonGroup}
                  key="info"
                  variant="info"
                  title="Profile"
                  align="end"
                >
                  <Dropdown.Item eventKey="1">{user.name}</Dropdown.Item>
                  <Dropdown.Item eventKey="2">{user.email}</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item eventKey="4" onClick={logout}>LOGOUT</Dropdown.Item>
                </DropdownButton>:<div className='d-flex gap-2'>
            <NavLink  className='links' to="/login">LOGIN</NavLink>
            <NavLink  className='links' to="/register">REGISTER</NavLink>
            </div>}
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>}
    
    </>
    )
}
export default NavBar;