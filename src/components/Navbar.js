import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2>E-Commerce</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </div>
  );
};

export default Navbar;
