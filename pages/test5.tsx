import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Header from './components/Header';
import Footer from './components/Footer';
import SideBox from './components/SideBox';
import HospitalList from './components/HospitalList';
import { useAuth } from './context/AuthContext';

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
  const { isLoggedIn, isGeneralUser } = useAuth();

  const authHeaders = {
    'Content-Type': 'application/json',
    'access-token': Cookies.get('access-token') || '',
    client: Cookies.get('client') || '',
    uid: Cookies.get('uid') || '',
  };

  const fetchHospitals = useCallback(async () => {
    try {
      const response = await axios.get<Hospital[]>(
        'http://localhost:3000/api/v1/hospitals',
        { headers: authHeaders }
      );
      setHospitals(response.data);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
    }
  }, []);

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
      <Header onRefresh={fetchHospitals} />

      <main className="page">
        <div className="content">
          <HospitalList
            hospitals={filteredHospitals}
            isLoggedIn={isLoggedIn}
            updateFavorites={updateFavorites}
          />
          <SideBox
            searchText={searchText}
            setSearchText={setSearchText}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            isGeneralUser={isGeneralUser}
            onRefresh={fetchHospitals}
          />
        </div>
      </main>

      <Footer />

      
    </>
  );
};

export default Home;