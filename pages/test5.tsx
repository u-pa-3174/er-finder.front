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
  region: string;
  is_favorited: boolean;
  emergency_transport: boolean;
}

const Home: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [searchText, setSearchText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  const authHeaders = {
    'Content-Type': 'application/json',
    'access-token': Cookies.get('access-token') || '',
    client: Cookies.get('client') || '',
    uid: Cookies.get('uid') || '',
  };

  const isLoggedIn =
    authHeaders['access-token'] &&
    authHeaders['client'] &&
    authHeaders['uid'];

  const fetchHospitals = async () => {
    try {
      const response = await axios.get<Hospital[]>(
        'http://localhost:3000/api/v1/hospitals',
        { headers: authHeaders }
      );
      setHospitals(response.data);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
    }
  };

  useEffect(() => {
    fetchHospitals();
  }, []);

  const updateFavorites = async (
    hospitalId: number,
    isCurrentlyFavorited: boolean
  ) => {
    try {
      if (isCurrentlyFavorited) {
        await axios.delete(
          `http://localhost:3000/api/v1/hospitals/${hospitalId}/favorites`,
          { headers: authHeaders }
        );
      } else {
        await axios.post(
          `http://localhost:3000/api/v1/hospitals/${hospitalId}/favorites`,
          {},
          { headers: authHeaders }
        );
      }

      setHospitals((prev) =>
        prev.map((h) =>
          h.id === hospitalId
            ? { ...h, is_favorited: !isCurrentlyFavorited }
            : h
        )
      );
    } catch (error) {
      console.error('Favorite action failed', error);
    }
  };

  const filteredHospitals = hospitals.filter((hospital) => {
    const matchSearch = hospital.name.includes(searchText);
    const matchRegion =
      selectedRegion === '' || hospital.region === selectedRegion;
    return matchSearch && matchRegion;
  });

  return (
    <>
      <Header />

      <main className="page">
        <div className="content">
          <HospitalList
            hospitals={filteredHospitals}
            isLoggedIn={!!isLoggedIn}
            updateFavorites={updateFavorites}
          />

          <SideBox
            searchText={searchText}
            setSearchText={setSearchText}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
          />
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .page {
          margin-top: 1.5cm;
        }

        .content {
          display: flex;              /* 横並び */
          align-items: flex-start;    /* 上揃え */
          gap: 20px;                  /* 間隔 */
          margin-left: 2.5cm;
          margin-right: 2.5cm;
        }
      `}</style>
    </>
  );
};

export default Home;
