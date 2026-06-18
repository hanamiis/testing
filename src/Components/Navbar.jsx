import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#121212",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>🎵 MOP Music</h2>

      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
        }}
      >
        Home
      </Link>
    </nav>
  );
}