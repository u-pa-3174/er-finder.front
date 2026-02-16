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
}

const FavoritesPage: React.FC = () => {
  const [favorites, setFavorites] = useState<Hospital[]>([]);
  const router = useRouter();

  const authHeaders = {
    'Content-Type': 'application/json',
    'access-token': Cookies.get('access-token') || '',
    client: Cookies.get('client') || '',
    uid: Cookies.get('uid') || '',
  };

  const isLoggedIn = authHeaders['access-token'] && authHeaders['client'] && authHeaders['uid'];

  const fetchFavorites = async () => {
    try {
      const response = await axios.get<Hospital[]>('http://localhost:3000/api/v1/hospitals', {
        headers: authHeaders,
      });

      // is_favorited が true の病院だけを抽出
      const favoritedHospitals = response.data.filter((hospital) => hospital.is_favorited);
      setFavorites(favoritedHospitals);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  useEffect(() => {
    if (!isLoggedIn) {
      alert('ログインが必要です');
      router.push('/login'); // 必要に応じてログインページへリダイレクト
      return;
    }

    fetchFavorites();
  }, []);

  return (
    <div>
      <h1>お気に入り病院一覧</h1>
      {favorites.length === 0 ? (
        <p>お気に入りの病院はまだありません。</p>
      ) : (
        <ul>
          {favorites.map((hospital) => (
            <li key={hospital.id}>
              <Link href={`/${hospital.id}/edit`}>
                <h2>{hospital.name}</h2>
              </Link>
              <p>{hospital.address}</p>
              <p>緊急搬送の可否: {hospital.emergency_transport ? '可' : '不可'}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FavoritesPage;
