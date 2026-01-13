import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header>
      <div className="logo">
        {/* Replace with <img src="/rp-logo.png" alt="RP Logo" /> if you have the file */}
        <span style={{color: '#333'}}>REPUBLIC</span>
        <span style={{color: '#333'}}>POLYTECHNIC</span>
      </div>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/diplomas">Diplomas</NavLink>
        <NavLink to="/register">Register</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;