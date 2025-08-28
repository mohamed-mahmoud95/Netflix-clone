import React, { useEffect, useRef } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";
import { Link } from "react-router-dom";

const Navbar = () => {
  const RefBar = useRef();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        RefBar.current.classList.add("dark-nav");
      } else {
        RefBar.current.classList.remove("dark-nav");
      }
    });
  }, []);
  return (
    <div ref={RefBar} className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>MY List</li>
          <li>Browser BY Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="" className="icons" />
        <p>children</p>
        <img src={bell_icon} alt="" className="icons" />
        <div className="navbar-porfile">
          <img src={profile_img} alt="" className="profile" />
          <img src={caret_icon} alt="" />
          <div className="dropdown">
            <Link to={`/Login`}>Sign out of Netflix</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
