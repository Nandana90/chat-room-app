import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { Link } from "react-router-dom";
import { db } from "../firebase";

export default function RoomList() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "rooms"), (snapshot) => {
      setRooms(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return unsubscribe;
  }, []);

  return (
    <div>
      {rooms.map((room) => (
        <div key={room.id}>
          <Link to={`/chat/${room.id}`}>
            {room.name}
          </Link>
        </div>
      ))}
    </div>
  );
}