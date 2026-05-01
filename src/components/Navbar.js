import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const navRef = useRef();

  // Close menu on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar" ref={navRef}>
      <div className="navbar-inner">
        <div className="nav-left" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</div>
          <Link to="/" className="logo">Dwellix</Link>
        </div>
        
        {menuOpen && <div className="nav-overlay" onClick={() => setMenuOpen(false)}></div>}

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <div className="sidebar-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div className="hamburger" style={{ display: 'block' }} onClick={() => setMenuOpen(false)}>☰</div>
              <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>Dwellix</Link>
            </div>
            <div className="close-btn" onClick={() => setMenuOpen(false)}>✕</div>
          </div>

          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/properties" onClick={() => setMenuOpen(false)}>Properties</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/add-property" onClick={() => setMenuOpen(false)}>Post Property</Link>

          <div className="sidebar-divider"></div>

          {user ? (
            <>
              <Link to="/profile" onClick={() => setMenuOpen(false)}>My Profile</Link>
              <div className="sidebar-divider"></div>
              <button className="btn logout-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/signup" className="btn primary" onClick={() => setMenuOpen(false)}>Signup</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
