// hooks/useFavoriteHospitals.ts
import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';

interface Hospital {
  id: number;
  name: string;
  address: string;
  isFavorited: boolean;
  emergency_transport: boolean;
}

const useFavoriteHospitals = () => {
  const [favoriteHospitals, setFavoriteHospitals] = useState<Hospital[]>([]);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const response = await axios.get<Hospital[]>('http://localhost:3000/api/v1/hospitals', {
          headers: { 'Content-Type': 'application/json' },
        });

        let hospitalsData = response.data;

        const savedHospitals = Cookies.get('hospitals');
        if (savedHospitals) {
          const parsedHospitals: Hospital[] = JSON.parse(savedHospitals);
          hospitalsData = hospitalsData.map(hospital => {
            const savedHospital = parsedHospitals.find(h => h.id === hospital.id);
            return savedHospital ? { ...hospital, isFavorited: savedHospital.isFavorited } : hospital;
          });
        }

        const favorites = hospitalsData.filter(h => h.isFavorited);
        setFavoriteHospitals(favorites);

      } catch (error) {
        console.error('Error fetching hospitals:', error);
      }
    };

    fetchHospitals();
  }, []);

  return favoriteHospitals;
};

export default useFavoriteHospitals;
