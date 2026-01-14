import { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">MODERN WOMEN</h2>

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* Menu */}
      <ul className={`nav-links ${open ? "active" : ""}`}>
        <li>Home</li>
        <li>Products</li>
        <li>Our Story</li>
        <li>Deals</li>
        <li>Blogs</li>
      </ul>
    </nav>
  );
};

export default Navbar;
