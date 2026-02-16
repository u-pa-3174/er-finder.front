import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link'; // Next.jsのLinkをインポート

interface Hospital {
  id: number;
  name: string;
  address: string;
  isFavorited: boolean;
  emergencyTransport: boolean; // 緊急搬送の可否を追加
}

const Home: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [favoriteHospitals, setFavoriteHospitals] = useState<Hospital[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<Hospital[]>('http://localhost:3000/api/v1/hospitals', {
          headers: {
            'Content-Type': 'application/json',
            'access-token': Cookies.get('access-token'),
            client: Cookies.get('client'),
            uid: Cookies.get('uid'),
          },
        });
        setHospitals(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    // クッキーからお気に入りの状態を読み込む
    const savedHospitals = Cookies.get('hospitals');
    if (savedHospitals) {
      const parsedHospitals: Hospital[] = JSON.parse(savedHospitals);
      setHospitals(parsedHospitals);
      const favoriteHospitals = parsedHospitals.filter(hospital => hospital.isFavorited);
      setFavoriteHospitals(favoriteHospitals);
    } else {
      fetchData();
    }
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

      if (hospitalIndex === -1) {
        return;
      }

      const updatedHospitals = [...hospitals];
      const hospital = updatedHospitals[hospitalIndex];

      if (hospital.isFavorited) {
        await axios.delete(`http://localhost:3000/api/v1/hospitals/${hospital.id}/favorites`, {
          headers: headers,
        });
      } else {
        await axios.post(`http://localhost:3000/api/v1/hospitals/${hospital.id}/favorites`, {}, {
          headers: headers,
        });
      }

      updatedHospitals[hospitalIndex] = { ...hospital, isFavorited: !hospital.isFavorited };
      setHospitals(updatedHospitals);

      // クッキーにお気に入りの状態を保存する
      Cookies.set('hospitals', JSON.stringify(updatedHospitals));

      // お気に入り登録済みの病院を更新
      const favoriteHospitals = updatedHospitals.filter(hospital => hospital.isFavorited);
      setFavoriteHospitals(favoriteHospitals);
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
            <Link href={`/${hospital.id}/edit`}> {/* Next.jsのLinkを使用 */}
              <a>
                <h2>{hospital.name}</h2>
              </a>
            </Link>
            <p>{hospital.address}</p>
            <p>緊急搬送の可否: {hospital.emergencyTransport ? '可' : '不可'}</p> {/* 緊急搬送の可否を表示 */}
            <button onClick={() => updateFavorites(hospital.id)}>
              {hospital.isFavorited ? '★' : '☆'}
            </button>
          </li>
        ))}
      </ul>
      
      <h1>お気に入り登録済みの病院一覧</h1>
      <ul>
        {favoriteHospitals.map((hospital) => (
          <li key={hospital.id}>
            <h2>{hospital.name}</h2>
            <p>{hospital.address}</p>
            <p>緊急搬送の可否: {hospital.emergencyTransport ? '可' : '不可'}</p> {/* 緊急搬送の可否を表示 */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
