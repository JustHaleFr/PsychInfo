import { Link } from "react-router-dom";
function Footer() {
  return (
    <div className="footer">
      <div className="footer-grid">
        <div>
          <div className="brand">Pysch<span>Info</span></div>
          <p className="muted">Plain information about psychological disorders, with sources.</p>
        </div>
        <div>
          <h5>Explore</h5>
          <Link to="/disorders">Disorders</Link>
          <Link to="/select">Self-check</Link>
          <Link to="/sources">Sources</Link>
        </div>
        <div>
          <h5>Legal</h5>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>
        <div>
          <h5>Help</h5>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
      <div className="footer-bottom">© 2026 PyschInfo. Not a substitute for professional diagnosis.</div>
    </div>
  );
}
export default Footer;
