import React from 'react'
import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <h2>React Portfolio</h2>

      <NavLink to="/">Home</NavLink> |
      <NavLink to="/about"> About</NavLink> |
      <NavLink to="/services"> Services</NavLink> |
      <NavLink to="/contact"> Contact</NavLink>

      
    </nav>
    
  );
}
export default NavBar;