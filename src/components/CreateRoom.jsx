import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

export default function CreateRoom() {
  const [room, setRoom] = useState("");

  const createRoom = async () => {
    if (!room) return;

    await addDoc(collection(db, "rooms"), {
      name: room,
    });

    setRoom("");
  };

  return (
    <div>
      <input
        placeholder="Room Name"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <button onClick={createRoom}>Create</button>
    </div>
  );
}