import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import MessageSender from "./components/MessageSender/MessageSender";
import Notifications from "./components/Notifications/Notifications";
import styles from "./App.module.css";

function App() {
  const [socket, setSocket] = useState(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3001");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "MESSAGE") {
        setMessages((prev) => [...prev, data.payload]);
      }

      if (data.type === "STATUS") {
        setStatus(data);
        setTimeout(() => setStatus(null), 2000);
      }
    };

    setSocket(ws);
    return () => ws.close();
  }, []);

  const sendMessage = () => {
    if (socket && input.trim()) {
      socket.send(
        JSON.stringify({
          type: "MESSAGE",
          payload: input
        })
      );
      setInput("");
    }
  };

  return (
    <div className={styles.app}>
      <Header />

      {status && (
        <div
          className={
            status.success
              ? styles.success
              : styles.error
          }
        >
          {status.message}
        </div>
      )}

      <div className={styles.main}>
        <div className={styles.left}>
          <MessageSender
            input={input}
            setInput={setInput}
            sendMessage={sendMessage}
          />
        </div>

        <div className={styles.right}>
          <Notifications messages={messages} />
        </div>
      </div>
    </div>
  );
}

export default App;
