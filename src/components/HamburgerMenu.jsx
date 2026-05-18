import { useState } from "react";
import { Link } from "react-router-dom";

function HamburgerMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* HAMBURGER BUTTON */}
      <button
        className="hamburger-btn"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        <div className={open ? "bar bar1 open" : "bar bar1"}></div>
        <div className={open ? "bar bar2 open" : "bar bar2"}></div>
        <div className={open ? "bar bar3 open" : "bar bar3"}></div>
      </button>

      {/* OPEN MENU */}
      <nav className={open ? "hamburger-menu open" : "hamburger-menu"}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/projects" onClick={() => setOpen(false)}>Projects</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </nav>
    </>
  );
}

export default HamburgerMenu;
