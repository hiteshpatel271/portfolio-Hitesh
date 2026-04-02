import React from 'react';

const Navbar = () => {
  return (
    <nav>
      <div className="nav-logo">HP<span>.</span></div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="#contact" className="nav-cta">Hire Me</a>
    </nav>
  );
};

export default Navbar;
