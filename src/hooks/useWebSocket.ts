import { useEffect, useRef, useState } from "react";

interface Task {
  id: string;
  text: string;
}

export const useWebSocket = (url: string) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [connectionState, setConnectionState] = useState<
    "connecting" | "open" | "closed"
  >("connecting");
  const [errorInfo, setErrorInfo] = useState<string | null>(null);

  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimer = useRef<any>(null);

  useEffect(() => {
    const connect = () => {
      try {
        const ws = new WebSocket(url);
        socketRef.current = ws;

        ws.onopen = () => {
          setConnectionState("open");
          setErrorInfo(null);
        };

        ws.onmessage = (event) => {
          // echo server yoki oddiy text message
          const newTask: Task = {
            id: Date.now().toString(),
            text: event.data,
          };

          setTasks((prev) => [...prev, newTask]);
        };

        ws.onclose = (event) => {
          setConnectionState("closed");

          // agar normal yopilmagan bo‘lsa reconnect
          if (!event.wasClean) {
            setErrorInfo("Ulanish uzildi, qayta ulanmoqda...");

            reconnectTimer.current = setTimeout(() => {
              connect();
            }, 3000);
          }
        };

        ws.onerror = () => {
          setErrorInfo("WebSocket xatosi");
        };
      } catch {
        setErrorInfo("Serverga ulanishda xatolik");
      }
    };

    connect();

    return () => {
      if (reconnectTimer.current) {
        clearTimeout(reconnectTimer.current);
      }
      socketRef.current?.close();
    };
  }, [url]);

  const sendData = (text: string) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(text);
    } else {
      setErrorInfo("Server bilan aloqa yo‘q");
    }
  };

  return {
    tasks,
    connectionState,
    sendData,
    errorInfo,
  };
};
