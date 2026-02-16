import { useRouter } from "next/router";
import { useEffect, useState, FormEvent, useRef } from "react";
import axios from "axios";
import Cookies from "js-cookie";

interface Message {
  id: number;
  content: string;
  sender: { id: number; name: string };
  created_at: string;
}

const ChatRoomPage: React.FC = () => {
  const router = useRouter();
  const { chatRoomId } = router.query;
  const chatBoxRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const currentUserId = Number(Cookies.get("user-id"));

  const authHeaders = {
    "Content-Type": "application/json",
    "access-token": Cookies.get("access-token") || "",
    client: Cookies.get("client") || "",
    uid: Cookies.get("uid") || "",
  };

  const getChatRoomId = () => (Array.isArray(chatRoomId) ? chatRoomId[0] : chatRoomId);

  const fetchMessages = async () => {
    const id = getChatRoomId();
    if (!id) return;
    try {
      const res = await axios.get<Message[]>(
        `http://localhost:3000/api/v1/chat_rooms/${id}/messages`,
        { headers: authHeaders }
      );
      setMessages(res.data);
      scrollToBottom();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!chatRoomId) return;
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [chatRoomId]);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    const id = getChatRoomId();
    if (!newMessage.trim() || !id) return;

    try {
      await axios.post(
        `http://localhost:3000/api/v1/chat_rooms/${id}/messages`,
        { message: { content: newMessage } },
        { headers: authHeaders }
      );
      setNewMessage("");
      fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  const scrollToBottom = () => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>チャットルーム {chatRoomId}</h1>

      <div
        ref={chatBoxRef}
        style={{
          border: "1px solid #ccc",
          padding: 10,
          minHeight: 400,
          marginBottom: 12,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        {messages.length === 0 && <p>メッセージはまだありません</p>}
        {messages.map((msg) => {
          const isMe = msg.sender.id === currentUserId;
          const time = new Date(msg.created_at).toLocaleTimeString("ja-JP", {
            hour: "2-digit",
            minute: "2-digit",
          });
          return (
            <div
              key={msg.id}
              style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}
            >
              <div
                style={{
                  backgroundColor: isMe ? "green" : "#cce7ff",
                  color: isMe ? "white" : "black",
                  padding: "8px 12px",
                  borderRadius: 16,
                  maxWidth: "70%",
                  position: "relative",
                }}
              >
                {msg.content}
                <span
                  style={{
                    fontSize: 10,
                    position: "absolute",
                    bottom: 2,
                    right: 6,
                    opacity: 0.7,
                  }}
                >
                  {time}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSendMessage} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="メッセージを入力"
          style={{ flex: 1, padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            borderRadius: 4,
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
          }}
        >
          送信
        </button>
      </form>
    </div>
  );
};

export default ChatRoomPage;
