import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/favicon.ico";
import "../css/nav.css"; 

const Navbar = () => {
  const navigate = useNavigate();


  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
    
      <Link to="/" className="navbar-left">
        <img src={logo} alt="Logo" className="navbar-logo" />
        <h1 className="navbar-title">Solutions</h1>
      </Link>

     
      <div className="navbar-right">
       
        {!user || !user.loggedIn ? (
          <Link to="/login">
            <button className="btn-login">Login</button>
          </Link>
        ) : (
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
