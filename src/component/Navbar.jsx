import React from 'react'
import {Link} from "react-router-dom";
import {Navbar,Nav} from 'react-bootstrap'


function NavigationBar() {
  return (
    <Navbar bg="dark" varient="dark">
        <Navbar.Brand as={Link} to ="/">Book Library</Navbar.Brand>
        <Nav className='mr-auto'>
            <Nav.Link as ={Link} to="/">Home</Nav.Link>
            <Nav.Link as ={Link} to="/">Add Book</Nav.Link>
        </Nav>
        

    </Navbar>
  )
}

export default NavigationBar