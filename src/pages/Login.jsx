import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const login = async () => {
    await signInWithPopup(auth, provider);
    navigate("/home");
  };

  return (
    <div className="login">
      <h1>Chat Room</h1>

      <button onClick={login}>
        Login with Google
      </button>
    </div>
  );
}