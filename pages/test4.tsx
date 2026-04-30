import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Header from './components/Header';
import Footer from './components/Footer';
import SideBox from './components/SideBox';
import HospitalList from './components/HospitalList';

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

  const updateFavorites = async (hospitalId: number, isCurrentlyFavorited: boolean) => {
    try {
       if (isCurrentlyFavorited){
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

  useEffect(() => {
    fetchHospitals();
  }, []);

  return (
    <>
      <Header />
      <main className="container">
        <div className="hospital-box">
          <h1>福島市の救急病院</h1>
          <HospitalList
            hospitals={hospitals}
            isLoggedIn={!!isLoggedIn}
            updateFavorites={updateFavorites}
          />
        </div>
      </main>
      <Footer />
      <SideBox />
    </>
  );
};

export default Home;
