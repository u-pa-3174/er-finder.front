import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link';
import Header from './components/Header'; // ヘッダーのみ使用
import Footer from './components/Footer';
import SideBox from './components/SideBox';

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
    <>
      <Header />
      <main className="container">

        <div className="hospital-box">
          <h1>福島市の救急病院</h1>
          <ul>
            {hospitals.map((hospital) => (
              <li key={hospital.id} className="hospital-line">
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
        </div>
      </main>
      <Footer />
      <SideBox /> 

      <style jsx>{`
        .container {
          margin-top: 1.5cm; /* ヘッダー高さ考慮＋余白 */
          margin-left: 2.5cm;
          margin-right: 14cm;
        }

        .hospital-box {
          border: 2px solid #ccc;
          
          padding: 20px;
          background-color: #fafafa;
          width: 100%;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .hospital-line {
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid #ddd;
        }

        .hospital-line:last-child {
          border-bottom: none;
        }

        h1 {
          font-size: 24px;
          margin-bottom: 16px;
        }

        h2 {
          font-size: 18px;
          margin-bottom: 4px;
        }

        p {
          margin: 4px 0;
        }

        button {
          margin-top: 6px;
          padding: 4px 8px;
          font-size: 14px;
          cursor: pointer;
        }
      `}</style>
    </>
  );
};

export default Home;
