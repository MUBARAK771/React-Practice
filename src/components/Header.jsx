import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
const Header = () => {
  const [menu, menubar] = useState("");
  const Menubar = () => {menubar(navbar)}
  const [navbar, usenav] = useState (true/false);
  const nav = () => {usenav()}
  return (
    <div>
      <header>
        <h2 className="logo">logo</h2>
        <ul className="nav" onAbort={nav}>
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>about</Link>
          <Link to={"/contact"}>contact</Link>
          <Link to={"/blog"}>Blog</Link>
        </ul>
        <button className="btn" onClick={Menubar}>menu</button>
      </header>
    </div>
  );
};
export default Header;
