import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  getDoc,
} from "firebase/firestore";
import { auth, db } from "../firebase";
import Message from "./Message";
import { Link } from "react-router-dom";

export default function ChatRoom({ roomId }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [roomName, setRoomName] = useState("");

  useEffect(() => {
    const q = query(
      collection(db, "rooms", roomId, "messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

        const fetchRoomName = async () => {
          const roomRef = doc(db, "rooms", roomId);
          const roomSnap = await getDoc(roomRef);

          if (roomSnap.exists()) {
            setRoomName(roomSnap.data().name);
          }
        };

      fetchRoomName();
    return () => unsubscribe();
  }, [roomId]);

  const sendMessage = async () => {
    if (text.trim() === "") return;

    await addDoc(collection(db, "rooms", roomId, "messages"), {
      text: text,
      user:
        auth.currentUser.displayName ||
        `Guest-${auth.currentUser.uid.slice(0, 5)}`,
      createdAt: serverTimestamp(),
    });

    setText("");
  };

  return (
    <div className="chat-container">
      <h2>{roomName}</h2>
      <Link to="/home">
        <button className="back-btn">⬅ Back to Home</button>
      </Link>

      <div className="messages">
        {messages.map((msg) => (
          <Message key={msg.id} msg={msg} />
        ))}
      </div>

      <div className="send-box">
        <input
          type="text"
          placeholder="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}