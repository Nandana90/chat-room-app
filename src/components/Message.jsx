export default function Message({ msg }) {
  return (
    <div className="message">
      <h4>{msg.user}</h4>
      <p>{msg.text}</p>
    </div>
  );
}