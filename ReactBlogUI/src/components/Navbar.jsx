
import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <span className="logo-icon">♡</span>
        HumanityHub<span className="logo-dot">.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#stories">Stories</a>
        <a href="#about">About</a>
      </div>

      <a href="#stories" className="nav-button">
        Explore Stories →
      </a>
    </nav>
  );
}

export default Navbar;
