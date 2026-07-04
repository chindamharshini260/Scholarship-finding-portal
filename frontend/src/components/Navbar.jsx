import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🎓 ScholarHub
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/scholarships">
          Scholarships
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>

        <Link to="/eligibility">
        Check Eligibility
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;