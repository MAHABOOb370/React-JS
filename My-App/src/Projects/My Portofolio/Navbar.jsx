
import React from 'react'

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">MB</a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar
