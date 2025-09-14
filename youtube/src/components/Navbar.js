import React from "react";
import search from "../assets/search.png";
import menu from "../assets/menu.png";
import logo from "../assets/logo.png";
import upload from "../assets/upload.png";
import profile from "../assets/jack.png";
import notification from "../assets/notification.png";
import more from "../assets/more.png";
import "./Navbar.css";
function Navbar() {
  return (
    <nav className="flex-div">
      <div className="nav-left flex-div">
        <img src={menu} className="menu" alt="" />
        <img src={logo} className="logo" alt="" />
      </div>
      <div className="nav_middle flex-div">
        <div className="search-box">
          <input type="text" placeholder="search" />
          <img src={search} alt="" />
        </div>
      </div>
      <div className="nav-right flex-div">
        <img src={upload} alt="" />
        <img src={more} alt="" />
        <img src={notification} alt="" />
        <img src={profile} className="user-icon" alt="" />
      </div>
    </nav>
  );
}

export default Navbar;
