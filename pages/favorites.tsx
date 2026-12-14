"use client";

import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FavoriteList from '../components/FavoriteList';
import { useAuth } from '../context/AuthContext';
import { fetchFavoritesApi, toggleFavoriteApi, Hospital } from '../lib/api';

const Favorites: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const { isLoggedIn } = useAuth();

  const handleRefresh = async () => {
    try {
      const data = await fetchFavoritesApi();
      setHospitals(data);
    } catch (error) {
      console.error('お気に入り取得エラー:', error);
    }
  };

  useEffect(() => {
    if (!isLoggedIn) return;
    handleRefresh();
  }, [isLoggedIn]);

  const updateFavorites = async (hospitalId: number, isFavorited: boolean) => {
    try {
      await toggleFavoriteApi(hospitalId, isFavorited);
      setHospitals((prev) =>
        isFavorited
          ? prev.filter((h) => h.id !== hospitalId)
          : prev.map((h) =>
              h.id === hospitalId ? { ...h, is_favorited: true } : h
            )
      );
    } catch (error) {
      console.error('お気に入り更新エラー:', error);
    }
  };

  return (
    <>
      <Header onRefresh={handleRefresh} />
      <main className="page">
        <div className="content">
          <FavoriteList
            hospitals={hospitals}
            updateFavorites={updateFavorites}
          />
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .page {
          padding-top: 30px;
          background-color: #cdcdce7c;
          min-height: 100vh;
        }
        .content {
          padding: 0px 125px;
          max-width: 900px;
          margin: 0 auto;
        }
      `}</style>
    </>
  );
};

export default Favorites;