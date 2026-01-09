import styles from "./MessageSender.module.css";

const MessageSender = ({ input, setInput, sendMessage }) => {
  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Send Message</h2>

      <textarea
        className={styles.textarea}
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button className={styles.button} onClick={sendMessage}>
        Send
      </button>
    </div>
  );
};

export default MessageSender;
