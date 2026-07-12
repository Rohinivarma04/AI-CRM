import { useState, useEffect } from "react";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    const response = await fetch("http://127.0.0.1:8000/history");
    const data = await response.json();
    setHistory(data);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const sendMessage = async () => {
    if (!message) return;

    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message,
      }),
    });

    const data = await response.json();

    setReply(data.reply);
    setMessage("");

    loadHistory();
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid gray",
        borderRadius: "10px",
      }}
    >
      <h2>AI Assistant</h2>

      <textarea
        rows="5"
        cols="50"
        placeholder="Ask AI..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br />
      <br />

      <button onClick={sendMessage}>
        Ask AI
      </button>

      <br />
      <br />

      <h3>Latest Response</h3>
      <p>{reply}</p>

      <hr />

      <h3>Chat History</h3>

      {history.length === 0 ? (
        <p>No chats yet.</p>
      ) : (
        history.map((chat, index) => (
          <div
            key={index}
            style={{
              border: "1px solid lightgray",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <p><b>You:</b> {chat.user}</p>
            <p><b>AI:</b> {chat.ai}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ChatBox;