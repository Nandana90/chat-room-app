import { useParams } from "react-router-dom";
import ChatRoom from "../components/ChatRoom";

export default function Chat() {
  const { roomId } = useParams();

  return <ChatRoom roomId={roomId} />;
}