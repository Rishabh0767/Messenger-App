import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import MessageSender from "./components/MessageSender/MessageSender";
import Notifications from "./components/Notifications/Notifications";
import styles from "./App.module.css";

function App() {
  const [socket, setSocket] = useState(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3001");

    ws.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    setSocket(ws);
    return () => ws.close();
  }, []);

  const sendMessage = () => {
    if (socket && input.trim()) {
      socket.send(input);
      setInput("");
    }
  };

  return (
    <div className={styles.app}>
      <Header />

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
