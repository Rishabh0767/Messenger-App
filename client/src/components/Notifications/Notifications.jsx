import { useState } from "react";
import styles from "./Notifications.module.css";

const Notifications = ({ messages }) => {
  const [open, setOpen] = useState(true);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2>Notifications</h2>
        <span className={styles.badge}>{messages.length}</span>
      </div>

      <button
        className={styles.toggle}
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide" : "View"} Notifications
      </button>

      {open && (
        <div className={styles.list}>
          {messages.length === 0 ? (
            <p className={styles.empty}>No notifications yet</p>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className={styles.message}>
                {msg}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;
