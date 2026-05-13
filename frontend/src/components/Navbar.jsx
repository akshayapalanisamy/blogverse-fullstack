import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { PenLine, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <Sparkles size={24} /> BlogVerse
      </Link>

      <div className="navlinks">
        <NavLink to="/">Explore</NavLink>
        {user && <NavLink to="/create"><PenLine size={16} /> Write</NavLink>}
        {user && <NavLink to="/my-posts">My Posts</NavLink>}
        {!user ? (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register" className="pill">Join</NavLink>
          </>
        ) : (
          <button onClick={handleLogout} className="ghost">Logout</button>
        )}
      </div>
    </nav>
  );
}
