import { signInWithPopup, signInAnonymously } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const googleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  };

  const guestLogin = async () => {
    try {
      await signInAnonymously(auth);
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="login">
      <div className="login-container">

        <h1>💬 Chat Room</h1>

        <p>Connect with friends and start chatting.</p>

        <button className="google-btn" onClick={googleLogin}>
          Login with Google
        </button>

        <div className="divider">OR</div>

        <button className="guest-btn" onClick={guestLogin}>
          Continue as Guest
        </button>

        <p className="footer-text">
          Powered by React & Firebase
        </p>

      </div>
    </div>
  );
}