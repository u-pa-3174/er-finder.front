"use client";

import { useEffect, useState } from "react";
import { VscArrowCircleUp } from "react-icons/vsc";

import Header from "./components/Header";
import Footer from "./components/Footer";
import SideBox from "./components/SideBox";
import HospitalList from "./components/HospitalList";
import { useAuth } from "./context/AuthContext";
import {
  fetchHospitalsApi,
  fetchNotificationsApi,
  toggleFavoriteApi,
  Hospital,
  Notification,
} from "./lib/api";

const Home: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [searchText, setSearchText] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const { isLoggedIn, isGeneralUser } = useAuth();

  // スクロールボタン表示管理
  const [showScrollTop, setShowScrollTop] = useState(false);

  // ==============================
  // 一括更新
  // ==============================
  const handleRefresh = async () => {
    try {
      const hospitalData = await fetchHospitalsApi({
        page: 1,
        name: searchText,
        region: selectedRegion,
      });

      setHospitals(hospitalData.hospitals);
    } catch (error) {
      console.error("病院データ取得エラー:", error);
    }

    if (isGeneralUser) {
      try {
        const notificationData = await fetchNotificationsApi();
        setNotifications(notificationData);
      } catch (error) {
        console.warn("通知データ取得失敗（無視可）:", error);
      }
    }
  };

  useEffect(() => {
    handleRefresh();
  }, []);

  // スクロール検知
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
      console.error("お気に入り更新エラー:", error);
    }
  };

  // ==============================
  // フィルタリング
  // ==============================
  const filteredHospitals = hospitals.filter((hospital) => {
    const matchSearch = hospital.name.includes(searchText);
    const matchRegion =
      selectedRegion === "" || hospital.region === selectedRegion;
    return matchSearch && matchRegion;
  });

  return (
    <>
      <Header onRefresh={handleRefresh} />

      <main className="page">
        <div className="content">
          <HospitalList
            hospitals={filteredHospitals}
            isLoggedIn={isLoggedIn}
            updateFavorites={updateFavorites}
            selectedRegion={selectedRegion}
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
          background-color: #e8fef7;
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