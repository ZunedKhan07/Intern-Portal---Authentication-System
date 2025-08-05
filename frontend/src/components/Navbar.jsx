import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>Home</Link>
      <Link to="/signup" style={{ color: "white", marginRight: "10px" }}>Signup</Link>
      <Link to="/login" style={{ color: "white" }}>Login</Link>
    </div>
  );
}
