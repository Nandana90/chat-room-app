import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>💬 Chat Room</h2>
      </div>

      <div className="nav-links">
        <Link to="/home">Home</Link>

        {auth.currentUser && (
          <span className="username">
            {auth.currentUser.displayName}
          </span>
        )}

        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}