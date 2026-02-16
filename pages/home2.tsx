import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link';

interface Hospital {
  id: number;
  name: string;
  address: string;
  is_favorited: boolean; // ← スネークケースに合わせて変更
  emergency_transport: boolean;
}

interface Notification {
  id: number;
  message: string;
  read: boolean;
  created_at: string;
}

const Home: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // 共通の認証ヘッダー
  const authHeaders = {
    'Content-Type': 'application/json',
    'access-token': Cookies.get('access-token') || '',
    client: Cookies.get('client') || '',
    uid: Cookies.get('uid') || '',
  };

  const fetchHospitals = async () => {
    try {
      const response = await axios.get<Hospital[]>('http://localhost:3000/api/v1/hospitals', {
        headers: authHeaders,
      });

      setHospitals(response.data);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const response = await axios.get<Notification[]>('http://localhost:3000/api/v1/notifications', {
        headers: authHeaders,
      });
      setNotifications(response.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  useEffect(() => {
    fetchHospitals();
    fetchNotifications();
  }, []);

  const updateFavorites = async (hospitalId: number, isCurrentlyFavorited: boolean) => {
    try {
      if (isCurrentlyFavorited) {
        await axios.delete(`http://localhost:3000/api/v1/hospitals/${hospitalId}/favorites`, {
          headers: authHeaders,
        });
      } else {
        await axios.post(`http://localhost:3000/api/v1/hospitals/${hospitalId}/favorites`, {}, {
          headers: authHeaders,
        });
      }

      // 状態を更新（ここでは局所的に更新）
      setHospitals((prev) =>
        prev.map((h) =>
          h.id === hospitalId ? { ...h, is_favorited: !isCurrentlyFavorited } : h
        )
      );
    } catch (error) {
      console.error('Favorite action failed', error);
    }
  };

  return (
    <div>
      <h1>病院一覧</h1>
      <ul>
        {hospitals.map((hospital) => (
          <li key={hospital.id}>
            <Link href={`/${hospital.id}/edit`}>
              <h2>{hospital.name}</h2>
            </Link>
            <p>{hospital.address}</p>
            <p>緊急搬送の可否: {hospital.emergency_transport ? '可' : '不可'}</p>
            <button onClick={() => updateFavorites(hospital.id, hospital.is_favorited)}>
              {hospital.is_favorited ? '★' : '☆'}
            </button>
          </li>
        ))}
      </ul>

      <h2>通知一覧</h2>
      <ul>
        {notifications.map((notification) => (
          <li key={notification.id}>
            <p>{notification.message}</p>
            <p>{new Date(notification.created_at).toLocaleString()}</p>
          </li>
        ))}
      </ul>

      <h1>お気に入り登録済みの病院一覧</h1>
      <ul>
        {hospitals
          .filter((h) => h.is_favorited)
          .map((hospital) => (
            <li key={hospital.id}>
              <h2>{hospital.name}</h2>
              <p>{hospital.address}</p>
              <p>緊急搬送の可否: {hospital.emergency_transport ? '可' : '不可'}</p>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Home;
