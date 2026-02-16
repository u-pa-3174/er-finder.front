// pages/Home.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface Hospital {
  id: number;
  name: string;
  address: string;
  is_favorited: boolean;
  emergency_transport: boolean;
  manager_user_id: number; // 病院管理ユーザーID
}

interface Notification {
  id: number;
  message: string;
  read: boolean;
  created_at: string;
}

const Home: React.FC = () => {
  const router = useRouter();
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const authHeaders = {
    'Content-Type': 'application/json',
    'access-token': Cookies.get('access-token') || '',
    client: Cookies.get('client') || '',
    uid: Cookies.get('uid') || '',
  };

  // 病院一覧取得
  const fetchHospitals = async () => {
    try {
      const res = await axios.get<Hospital[]>('http://localhost:3000/api/v1/hospitals', { headers: authHeaders });
      setHospitals(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 通知一覧取得
  const fetchNotifications = async () => {
    try {
      const res = await axios.get<Notification[]>('http://localhost:3000/api/v1/notifications', { headers: authHeaders });
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHospitals();
    fetchNotifications();
  }, []);

  // お気に入り登録/解除
  const updateFavorites = async (hospitalId: number, isFavorited: boolean) => {
    try {
      if (isFavorited) {
        await axios.delete(`http://localhost:3000/api/v1/hospitals/${hospitalId}/favorites`, { headers: authHeaders });
      } else {
        await axios.post(`http://localhost:3000/api/v1/hospitals/${hospitalId}/favorites`, {}, { headers: authHeaders });
      }
      setHospitals(prev =>
        prev.map(h => h.id === hospitalId ? { ...h, is_favorited: !isFavorited } : h)
      );
    } catch (err) {
      console.error(err);
    }
  };

  // チャット開始
  const startChatWithHospital = async (managerUserId: number) => {
    try {
      const res = await axios.post(
        'http://localhost:3000/api/v1/chat_rooms',
        { receiver_id: managerUserId },
        { headers: authHeaders }
      );
      const chatRoomId = res.data.id;
      router.push(`/chat/${chatRoomId}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <h1>病院一覧</h1>
      <ul>
        {hospitals.map(hospital => (
          <li key={hospital.id} style={{ marginBottom: 16, borderBottom: '1px solid #ccc', paddingBottom: 8 }}>
            <Link href={`/${hospital.id}/edit`}><h2>{hospital.name}</h2></Link>
            <p>{hospital.address}</p>
            <p>緊急搬送: {hospital.emergency_transport ? '可' : '不可'}</p>

            <button onClick={() => updateFavorites(hospital.id, hospital.is_favorited)} style={{ marginRight: 8 }}>
              {hospital.is_favorited ? '★' : '☆'}
            </button>

            {/* チャットリンク */}
            <Link
              href={`/chat/${hospital.manager_user_id}`}
              onClick={(e) => {
                e.preventDefault();
                startChatWithHospital(hospital.manager_user_id);
              }}
              style={{ color: '#007bff', textDecoration: 'underline' }}
            >
              搬送依頼のメッセージを送る
            </Link>
          </li>
        ))}
      </ul>

      <h2>通知一覧</h2>
      <ul>
        {notifications.map(n => (
          <li key={n.id} style={{ marginBottom: 8 }}>
            <p>{n.message}</p>
            <p style={{ fontSize: 12, color: '#666' }}>{new Date(n.created_at).toLocaleString()}</p>
          </li>
        ))}
      </ul>

      <h1>お気に入り病院</h1>
      <ul>
        {hospitals.filter(h => h.is_favorited).map(h => (
          <li key={h.id} style={{ marginBottom: 16 }}>
            <h2>{h.name}</h2>
            <p>{h.address}</p>
            <p>緊急搬送: {h.emergency_transport ? '可' : '不可'}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
