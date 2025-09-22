import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#333", color: "#fff" }}>
      <Link to="/profile" style={{ color: "white", marginRight: "20px" }}>
        Profile
      </Link>
      <Link to="/leaderboards" style={{ color: "white", marginRight: "20px" }}>
        Leaderboards
      </Link>
      <Link to="/tournaments" style={{ color: "white" }}>
        Tournaments
      </Link>
    </nav>
  );
}
