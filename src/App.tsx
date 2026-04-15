import { useState } from "react";
import { useWebSocket } from "./hooks/useWebSocket";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const { tasks, connectionState, sendData, errorInfo } = useWebSocket(
    "wss://echo.websocket.org",
  );

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    sendData(input);
    setInput("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        maxWidth: "450px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <h3>Realtime Tasks (WS)</h3>

        <span
          style={{
            fontSize: "12px",
            padding: "4px 10px",
            borderRadius: "12px",
            color: "#fff",
            background: connectionState === "open" ? "#22c55e" : "#ef4444",
          }}
        >
          {connectionState}
        </span>
      </div>

      {/* ERROR */}
      {errorInfo && (
        <div
          style={{
            background: "#fee2e2",
            color: "#991b1b",
            padding: "8px",
            borderRadius: "8px",
            marginBottom: "10px",
          }}
        >
          {errorInfo}
        </div>
      )}

      {/* LIST */}
      <div
        style={{
          height: "350px",
          overflowY: "auto",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "10px",
          background: "#f8fafc",
          marginBottom: "15px",
        }}
      >
        <AnimatePresence>
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                background: "#fff",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "8px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              }}
            >
              {task.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* INPUT */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Xabar yozing..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
          }}
        />

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={connectionState !== "open"}
          style={{
            padding: "0 16px",
            borderRadius: "8px",
            border: "none",
            background: connectionState === "open" ? "#2563eb" : "#94a3b8",
            color: "#fff",
            cursor: connectionState === "open" ? "pointer" : "not-allowed",
          }}
        >
          Send
        </motion.button>
      </div>
    </motion.div>
  );
}

export default App;
