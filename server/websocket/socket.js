const WebSocket = require("ws");
const db = require("../db/mysql");

function setupWebSocket(server) {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", async (ws) => {
    console.log("Client connected");

    // Send old messages
    const [rows] = await db.query(
      "SELECT content FROM messages ORDER BY created_at ASC"
    );

    rows.forEach((row) => {
      ws.send(
        JSON.stringify({
          type: "MESSAGE",
          payload: row.content
        })
      );
    });

    ws.on("message", async (data) => {
      try {
        const parsed = JSON.parse(data.toString());

        if (parsed.type === "MESSAGE") {
          const text = parsed.payload;

          // Save to DB
          await db.query(
            "INSERT INTO messages (content) VALUES (?)",
            [text]
          );

          // ACK to sender
          ws.send(
            JSON.stringify({
              type: "STATUS",
              success: true,
              message: "Message saved successfully"
            })
          );

          // Broadcast message
          wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(
                JSON.stringify({
                  type: "MESSAGE",
                  payload: text
                })
              );
            }
          });
        }
      } catch (err) {
        console.error(err);

        ws.send(
          JSON.stringify({
            type: "STATUS",
            success: false,
            message: "Failed to save message"
          })
        );
      }
    });

    ws.on("close", () => {
      console.log("Client disconnected");
    });
  });
}

module.exports = setupWebSocket;
