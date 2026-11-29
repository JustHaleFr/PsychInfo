import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div className="topbar">
      <Link to="/" className="brand">Pysch<span>Info</span></Link>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/disorders">Disorders</Link>
        <Link to="/sources">Sources</Link>
        <Link to="/about">About</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login" className="btn-main">Login</Link>
      </div>
    </div>
  );
}
export default Navbar;
