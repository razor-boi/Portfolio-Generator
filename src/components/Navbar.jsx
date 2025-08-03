import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; // styling in a separate file

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">My Portfolio</div>
      <h2>Meet Our Professionals</h2>
      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/portfolio">Portfolio</Link>
      </div>
    </nav>
  );
};

export default Navbar;
