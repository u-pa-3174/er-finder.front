import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link';
import Layout from './components/Layout'; // Layout コンポーネントをインポート

interface Hospital {
  id: number;
  name: string;
  address: string;
  isFavorited: boolean;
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
  const [favoriteHospitals, setFavoriteHospitals] = useState<Hospital[]>([]);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const response = await axios.get<Hospital[]>('http://localhost:3000/api/v1/hospitals', {
          headers: {
            'Content-Type': 'application/json',
          },
        });

        // APIから取得したデータ
        let hospitalsData = response.data;

        // クッキーからお気に入り情報を取得
        const savedHospitals = Cookies.get('hospitals');
        if (savedHospitals) {
          const parsedHospitals: Hospital[] = JSON.parse(savedHospitals);
          // APIデータとクッキーのお気に入りデータをマージ
          hospitalsData = hospitalsData.map(hospital => {
            const savedHospital = parsedHospitals.find(h => h.id === hospital.id);
            return savedHospital ? { ...hospital, isFavorited: savedHospital.isFavorited } : hospital;
          });
        }

        setHospitals(hospitalsData);
        setFavoriteHospitals(hospitalsData.filter(hospital => hospital.isFavorited));

        // クッキーに最新のデータを保存
        Cookies.set('hospitals', JSON.stringify(hospitalsData));
      } catch (error) {
        console.error('Error fetching hospitals:', error);
      }
    };

    const fetchNotifications = async () => {
      try {
        const response = await axios.get<Notification[]>('http://localhost:3000/api/v1/notifications', {
          headers: {
            'Content-Type': 'application/json',
            'access-token': Cookies.get('access-token'),
            client: Cookies.get('client'),
            uid: Cookies.get('uid'),
          },
        });
        setNotifications(response.data);
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    fetchHospitals();
    fetchNotifications();
  }, []);

  const updateFavorites = async (hospitalId: number) => {
    try {
      const headers = {
        'Content-Type': 'application/json',
        'access-token': Cookies.get('access-token'),
        client: Cookies.get('client'),
        uid: Cookies.get('uid'),
      };

      const hospitalIndex = hospitals.findIndex((h) => h.id === hospitalId);
      if (hospitalIndex === -1) return;

      const updatedHospitals = [...hospitals];
      const hospital = updatedHospitals[hospitalIndex];

      if (hospital.isFavorited) {
        await axios.delete(`http://localhost:3000/api/v1/hospitals/${hospital.id}/favorites`, { headers });
      } else {
        await axios.post(`http://localhost:3000/api/v1/hospitals/${hospital.id}/favorites`, {}, { headers });
      }

      updatedHospitals[hospitalIndex] = { ...hospital, isFavorited: !hospital.isFavorited };
      setHospitals(updatedHospitals);
      setFavoriteHospitals(updatedHospitals.filter(h => h.isFavorited));

      // クッキーを最新のデータで更新
      Cookies.set('hospitals', JSON.stringify(updatedHospitals));
    } catch (error) {
      console.error('Favorite action failed', error);
    }
  };

  return (
    <Layout> {/* Layout コンポーネントでラップ */}
      <h1>病院一覧</h1>
      <ul>
        {hospitals.map((hospital) => (
          <li key={hospital.id}>
            <Link href={`/${hospital.id}/edit`}>
              <h2>{hospital.name}</h2>
            </Link>
            <p>{hospital.address}</p>
            <p>緊急搬送の可否: {hospital.emergency_transport ? '可' : '不可'}</p>
            <button onClick={() => updateFavorites(hospital.id)}>
              {hospital.isFavorited ? '★' : '☆'}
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
        {favoriteHospitals.map((hospital) => (
          <li key={hospital.id}>
            <h2>{hospital.name}</h2>
            <p>{hospital.address}</p>
            <p>緊急搬送の可否: {hospital.emergency_transport ? '可' : '不可'}</p>
          </li>
        ))}
      </ul>
    </Layout>
  );
};

export default Home;
