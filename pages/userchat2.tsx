import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/router";

interface ChatRoom {
  id: number;
  sender: { id: number; name: string; email: string };
  receiver: { id: number; name: string; email: string };
}

const ChatRoomList: React.FC = () => {
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const authHeaders = {
    "Content-Type": "application/json",
    "access-token": Cookies.get("access-token") || "",
    client: Cookies.get("client") || "",
    uid: Cookies.get("uid") || "",
  };

  useEffect(() => {
    const fetchChatRooms = async () => {
      try {
        const res = await axios.get<ChatRoom[]>(
          "http://localhost:3000/api/v1/chat_rooms",
          { headers: authHeaders }
        );
        setChatRooms(res.data);
      } catch (err) {
        console.error("チャットルーム一覧の取得に失敗:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchChatRooms();
  }, []);

  const currentUserUid = Cookies.get("uid");

  const openChatRoom = (roomId: number) => {
    router.push(`/chat/${roomId}`);
  };

  if (loading) return <p>読み込み中...</p>;

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>チャットルーム一覧</h1>

      {chatRooms.length === 0 && <p>チャットルームがありません。</p>}

      {chatRooms.map((room) => {
        const isSender = room.sender.email === currentUserUid;
        const partner = isSender ? room.receiver : room.sender;

        return (
          <div
            key={room.id}
            onClick={() => openChatRoom(room.id)}
            style={{
              border: "1px solid #ccc",
              borderRadius: 8,
              padding: 12,
              marginBottom: 10,
              cursor: "pointer",
              backgroundColor: "#f8f9fa",
            }}
          >
            <p style={{ margin: 0, fontWeight: "bold" }}>
              相手: {partner.name || partner.email}
            </p>

            <p style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
              Room ID: {room.id}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default ChatRoomList;
