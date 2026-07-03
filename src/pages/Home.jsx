import Navbar from "../components/Navbar";
import CreateRoom from "../components/CreateRoom";
import RoomList from "../components/RoomList";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="home-page">
        <div className="home-card">
          <h1>💬 Chat Rooms</h1>
          <p>Create a room or join an existing one to start chatting.</p>

          <CreateRoom />

          <div className="room-section">
            <h2>Available Rooms</h2>
            <RoomList />
          </div>
        </div>
      </div>
    </>
  );
}