import React from 'react';
import { NavLink } from 'react-router-dom';
import '../Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-link">Welcome</NavLink>
      <NavLink to="/java" className="nav-link">Java</NavLink>
      <NavLink to="/python" className="nav-link">Python</NavLink>
      <NavLink to="/golang" className="nav-link">Golang</NavLink>
    </nav>
  );
}
