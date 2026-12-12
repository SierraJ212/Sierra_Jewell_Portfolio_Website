
/**
 * Site header.
 * Displays navigation links based on authentication status.
 */

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Header.css";
import sierraLogo from "../assets/sierraLogo.png";

function Header() {
  const { isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate("/signin");
  }

  return (
    <header>
      <h1>
        Hello, I am <span className="highlight-word">Sierra</span>.
      </h1>

      <h2>Junior Software Engineer</h2>

      <nav>
        <ul>
          <li>
            <img src={sierraLogo} alt="Sierra Jewell Logo" />
          </li>

          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Me</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/references">References</Link></li>
          <li><Link to="/contact">Contact Me</Link></li>

          {isAuthenticated ? (
            <>
              <li>
                <Link to="/admin">Admin Dashboard</Link>
              </li>
              <li>
                <button
                  type="button"
                  className="signout-button"
                  onClick={handleSignOut}
                >
                  Sign Out
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/signup">Sign Up</Link></li>
              <li><Link to="/signin">Sign In</Link></li>
            </>
          )}
        </ul>
      </nav>

      <hr />
    </header>
  );
}

export default Header;
