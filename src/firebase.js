import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAhYsOG0h0uDUrpuxH2-Pyixb8BLUkJmUc",
  authDomain: "chatapp-9d394.firebaseapp.com",
  projectId: "chatapp-9d394",
  storageBucket: "chatapp-9d394.firebasestorage.app",
  messagingSenderId: "400168845500",
  appId: "1:400168845500:web:45f7775fc68629f61210b9",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);