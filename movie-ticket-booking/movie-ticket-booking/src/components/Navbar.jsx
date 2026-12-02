import { Link, NavLink, useNavigate } from "react-router-dom";
import { Film, Ticket, UserCircle, LogOut } from "lucide-react";
import { getUser, logoutUser } from "../utils/storage";

export default function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  function handleLogout() {
    logoutUser();
    navigate("/");
    window.location.reload();
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand"><span className="brand-icon"><Film size={22} /></span>cine<span>book</span></Link>
        <nav className="nav-links">
          <NavLink to="/">Movies</NavLink>
          <NavLink to="/my-bookings">My Bookings</NavLink>
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="welcome-user"><UserCircle size={17} /> {user.name}</span>
              <button className="icon-button" onClick={handleLogout} title="Logout"><LogOut size={18} /></button>
            </>
          ) : <Link className="login-link" to="/login">Sign in</Link>}
        </div>
      </div>
    </header>
  );
}