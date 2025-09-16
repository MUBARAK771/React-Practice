import React, { useRef } from 'react'
import { useState } from 'react';
import "../components/style.css";
import {FaBars, FaTimes} from 'react-icons/fa'

function Header () {
  const navRef = useRef();
  const showNavbar = () => {
    navRef.current.classList.toggle('Responsive_header')
  }
  return (
    <div>
      <div className="headers">
        <h2 className="logo">logo</h2>

        <nav ref={navRef}>
          <a href=" /#">Home</a>
          <a href=" /#">About</a>
          <a href=" /#">Contact</a>
          <a href=" /#">Blogs</a>
          <button className="nav_button nav-close-btn" onClick={showNavbar}>
            <FaTimes />
          </button>
        </nav>
        <button className="nav_button bar" onClick={showNavbar}>
          <FaBars />
        </button>
      </div>
    </div>
  );
}

export default Header;