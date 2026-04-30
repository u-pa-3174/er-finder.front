"use client";

import { useEffect, useState } from 'react';
import { VscArrowCircleUp } from "react-icons/vsc";

import Header from './components/Header';
import Footer from './components/Footer';
import SideBox from './components/SideBox';
import HospitalList from './components/HospitalList';
import { useAuth } from './context/AuthContext';
import {
  fetchHospitalsApi,
  fetchNotificationsApi,
  toggleFavoriteApi,
  Hospital,
  Notification,
} from './lib/api';

const Home: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [searchText, setSearchText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const { isLoggedIn, isGeneralUser } = useAuth();

  // 👇 追加：ページネーション
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // 👇 スクロールボタン
  const [showScrollTop, setShowScrollTop] = useState(false);

  // ==============================
  // データ取得（重要）
  // ==============================
  const handleRefresh = async () => {
    try {
      const data = await fetchHospitalsApi({
        page: page,
        name: searchText,
        region: selectedRegion,
      });

      setHospitals(data.hospitals);
      setTotalPages(data.total_pages);

    } catch (error) {
      console.error('病院データ取得エラー:', error);
    }

    if (isGeneralUser) {
      try {
        const notificationData = await fetchNotificationsApi();
        setNotifications(notificationData);
      } catch (error) {
        console.warn('通知データ取得失敗（無視可）:', error);
      }
    }
  };

  // 👇 データ再取得トリガー
  useEffect(() => {
    handleRefresh();
  }, [page, searchText, selectedRegion]);

  // 👇 検索時はページを1に戻す（超重要）
  useEffect(() => {
    setPage(1);
  }, [searchText, selectedRegion]);

  // 👇 スクロール検知
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ==============================
  // お気に入り切替
  // ==============================
  const updateFavorites = async (
    hospitalId: number,
    isCurrentlyFavorited: boolean
  ) => {
    try {
      await toggleFavoriteApi(hospitalId, isCurrentlyFavorited);

      setHospitals((prev) =>
        prev.map((h) =>
          h.id === hospitalId
            ? { ...h, is_favorited: !isCurrentlyFavorited }
            : h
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

          <HospitalList
            hospitals={hospitals}
            isLoggedIn={isLoggedIn}
            updateFavorites={updateFavorites}
            selectedRegion={selectedRegion}
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />

          <SideBox
            searchText={searchText}
            setSearchText={setSearchText}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            isGeneralUser={isGeneralUser}
            notifications={notifications}
            onRefresh={handleRefresh}
          />

        </div>
      </main>

      <Footer />

      {/* スクロールトップ */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="scrollTopBtn"
        >
          <VscArrowCircleUp />
        </button>
      )}

      <style jsx>{`
        .page {
          padding-top: 30px;
          background-color: #32a4e636;
        }

        .content {
          display: flex;
          gap: 50px;
          padding: 0px 125px;
        }

        .scrollTopBtn {
          position: fixed;
          bottom: 30px;
          right: 350px;
          font-size: 100px;
          color: #2d86ece5;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 1000;
        }

        .scrollTopBtn:hover {
          opacity: 0.7;
        }
      `}</style>
    </>
  );
};

export default Home;