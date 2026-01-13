import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

function Diplomas() {
  return (
    <div className="container">
      <h1>Schools</h1>
      
      {/* Sub-navigation for the nested routes */}
      <div className="school-nav">
        <NavLink to="IT">Information Technology</NavLink>
        <NavLink to="fintech">Financial Technology</NavLink>
      </div>

      {/* This is where the nested content (IT or Fintech) will appear */}
      <Outlet />
    </div>
  );
}

export default Diplomas;