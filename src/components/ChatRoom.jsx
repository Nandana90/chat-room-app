import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../firebase";
import Message from "./Message";

export default function ChatRoom({ roomId }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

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

    return () => unsubscribe();
  }, [roomId]);

  const sendMessage = async () => {
    if (text.trim() === "") return;

    await addDoc(collection(db, "rooms", roomId, "messages"), {
      text: text,
      user: auth.currentUser.displayName,
      createdAt: serverTimestamp(),
    });

    setText("");
  };

  return (
    <div className="chat-container">
      <h2>Chat Room</h2>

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