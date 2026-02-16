import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link';
import Layout from './components/Layout'; // Layout コンポーネントをインポート

interface Hospital {
  id: number;
  name: string;
  address: string;
  is_favorited: boolean;
  emergency_transport: boolean;
}

const Home: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  const authHeaders = {
    'Content-Type': 'application/json',
    'access-token': Cookies.get('access-token') || '',
    client: Cookies.get('client') || '',
    uid: Cookies.get('uid') || '',
  };

  const isLoggedIn = authHeaders['access-token'] && authHeaders['client'] && authHeaders['uid'];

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

  useEffect(() => {
    fetchHospitals();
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
    <Layout>
      <h1>病院一覧</h1>
      <ul>
        {hospitals.map((hospital) => (
          <li key={hospital.id}>
            <Link href={`/${hospital.id}/edit`}>
              <h2>{hospital.name}</h2>
            </Link>
            <p>{hospital.address}</p>
            <p>緊急搬送の可否: {hospital.emergency_transport ? '可' : '不可'}</p>
            {isLoggedIn && (
              <button onClick={() => updateFavorites(hospital.id, hospital.is_favorited)}>
                {hospital.is_favorited ? '★' : '☆'}
              </button>
            )}
          </li>
        ))}
      </ul>
    </Layout>
  );
};

export default Home;
