import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='main'>
      <div>
        <h2>Hitesh patidar</h2>
      </div>
      <div className="NameBar">

        <a href="/">Home</a>
        <a href="/About">About</a>
        <a href="/Work">Work</a>
        <a href="/Contact">Contact</a>
        <a href="/">Resume</a>
      </div>
      <div>
        <a href="/">login</a>
      </div>
    </div>
  )
}

export default Navbar
