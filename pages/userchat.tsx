import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/router";

interface ChatRoom {
  id: number;
  sender: { id: number; name: string; email: string };
  receiver: { id: number; name: string; email: string };
  last_message?: string;
  last_time?: string;
  unread_count?: number;
  hospital_name?: string;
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
        console.error("チャットルーム取得失敗:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchChatRooms();
  }, []);

  const openChatRoom = (roomId: number) => {
    router.push(`/chat/${roomId}`);
  };

  if (loading) return <p>読み込み中...</p>;

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">チャットルーム一覧</h1>

      {chatRooms.length === 0 && <p>チャットルームがありません。</p>}

      {chatRooms.map((room) => {
        const partner = room.sender.name === Cookies.get("uid") ? room.receiver : room.sender;
        const displayName = room.hospital_name || partner.name || partner.email;
        const lastTime = room.last_time
          ? new Date(room.last_time).toLocaleTimeString("ja-JP", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "";

        return (
          <div
            key={room.id}
            onClick={() => openChatRoom(room.id)}
            className="border rounded-xl p-4 mb-3 cursor-pointer bg-white hover:bg-gray-50 shadow-sm flex"
          >
            <div className="flex-1">
              <p
                className="font-bold text-lg text-blue-600 hover:underline"
                onClick={(e) => {
                  e.stopPropagation();
                  openChatRoom(room.id);
                }}
              >
                {displayName}
              </p>
              <p className="text-sm text-gray-600 truncate max-w-[90%]">
                {room.last_message || "メッセージなし"}
              </p>
            </div>

            <div className="ml-3 flex flex-col items-end">
              <p className="text-xs text-gray-500">{lastTime}</p>
              {room.unread_count && room.unread_count > 0 && (
                <div className="mt-1 bg-green-500 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full">
                  {room.unread_count}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ChatRoomList;
