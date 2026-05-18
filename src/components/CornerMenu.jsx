import { Link } from "react-router-dom";

function CornerMenu() {
  return (
    <>
      <Link to="/" className="corner-link top-left">Home</Link>
      <Link to="/projects" className="corner-link top-right">Projects</Link>
      <Link to="/about" className="corner-link bottom-left">About</Link>
      <Link to="/contact" className="corner-link bottom-right">Contact</Link>
    </>
  );
}

export default CornerMenu;
