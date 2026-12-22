
import { useRef } from 'react';
import { LuMapPinned, LuMessageSquareText } from "react-icons/lu";
import { FaPhone, FaStar, FaAmbulance } from "react-icons/fa";
import Image from "next/image";

interface Hospital {
  id: number;
  image_url: string | null;
  name: string;
  address: string;
  region: string;
  phone_number: string;
  is_favorited: boolean;
  emergency_transport: boolean;
  emergency_transport_updated_at: string | null;
  message: string;
  hospital_id: number;
}

interface Props {
  hospitals: Hospital[];
  isLoggedIn: boolean;
  updateFavorites: (id: number, isFavorited: boolean) => void;
  selectedRegion: string;
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
}

const HospitalList: React.FC<Props> = ({
  hospitals,
  isLoggedIn,
  updateFavorites,
  selectedRegion,
  page,
  totalPages,
  setPage
}) => {

  const topRef = useRef<HTMLDivElement>(null);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    topRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  const getPageNumbers = () => {
    const delta = 2;
    const pages: (number | string)[] = [];

    pages.push(1);

    if (page - delta > 2) {
      pages.push("...");
    }

    for (
      let i = Math.max(2, page - delta);
      i <= Math.min(totalPages - 1, page + delta);
      i++
    ) {
      pages.push(i);
    }

    if (page + delta < totalPages - 1) {
      pages.push("...");
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="hospital-box" ref={topRef}>

      <div className="title-content">
        <h1 className="list-title">
          <span className="region-text">
            {selectedRegion || '福島県'}
          </span>
          の救急病院
        </h1>

        <p className="list-count">
          {hospitals.length}件を表示
        </p>
      </div>

      <hr className="divider" />

      <ul>
        {hospitals.map((hospital) => (
          <li key={hospital.id} className="hospital-item">

            <div className="hospital-header">
              <h3>{hospital.name}</h3>

              {isLoggedIn && (
                <button
                  onClick={() =>
                    updateFavorites(
                      hospital.id,
                      hospital.is_favorited
                    )
                  }
                  className="favorite-btn"
                >
                  <FaStar
                    className="star"
                    color={
                      hospital.is_favorited
                        ? "#f5a623"
                        : "#ccc"
                    }
                  />
                </button>
              )}
            </div>

            <div
              className={`hospital-info-group ${
                !hospital.image_url ? "no-image" : ""
              }`}
            >

              {hospital.image_url && (
                <Image
                  src={hospital.image_url}
                  alt={`${hospital.name}の画像`}
                  width={227}
                  height={170}
                  className="hospital-image"
                />
              )}

              <div className="hospital-details">

                <p className="info">
                  <LuMapPinned
                    className="icon"
                    size={20}
                    color="#484a4bab"
                  />
                  <span>住所:</span>
                  {hospital.address}
                </p>

                <p className="info">
                  <FaPhone
                    className="phone-icon"
                    size={17}
                    color="#717374"
                    style={{
                      marginTop: "3px",
                      marginLeft: "3px",
                      flexShrink: 0
                    }}
                  />
                  <span>電話番号:</span>
                  {hospital.phone_number}
                </p>

                <p className="info">
                  <FaAmbulance
                    className="icon"
                    size={22}
                    color="#717374"
                  />
                  <span>緊急搬送の受け入れ:</span>
                  {hospital.emergency_transport
                    ? '可'
                    : '不可'}
                </p>

                <div className="info">
                  <LuMessageSquareText
                    className="message-icon"
                    size={19}
                    color="#717374"
                    style={{
                      marginTop: "7px",
                      marginLeft: "2px",
                      flexShrink: 0
                    }}
                  />
                  <div className="message-block">
                    <p className="message-title">
                      病院からのメッセージ
                    </p>
                    <p className="message">
                      {hospital.message}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <p className="updated-at">
              受け入れ情報最終更新時刻：
              {hospital.emergency_transport_updated_at
                ? new Date(
                    hospital.emergency_transport_updated_at
                  ).toLocaleString('ja-JP')
                : '未更新'}
            </p>

            <hr className="border" />

          </li>
        ))}
      </ul>

      <div className="pagination">

        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          前へ
        </button>

        {getPageNumbers().map((p, i) =>
          p === "..." ? (
            <span
              key={i}
              className="dots"
            >
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() =>
                handlePageChange(Number(p))
              }
              className={
                page === p
                  ? "active"
                  : ""
              }
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
        >
          次へ
        </button>

      </div>

      <style jsx>{`
        .hospital-box {
          border: 2px solid #ccc;
          flex: 1;
          min-width: 0;
          background-color: #ffffff;
        }

        .title-content {
          margin-left: 20px;
          margin-top: 20px;
        }

        .list-title {
          font-size: 26px;
          font-weight: 400;
        }

        .region-text {
          color: #2c7be5;
          font-weight: 500;
          margin-right: 4px;
        }

        .list-count {
          margin-top: 40px;
          margin-bottom: 24px;
          font-size: 16px;
          color: #666;
        }

        .divider {
          border: none;
          border-top: 4px solid #2ca1e5;
          margin: 20px 20px 0;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .hospital-item {
          margin-left: 20px;
          margin-right: 20px;
          min-width: 0;
        }

        .hospital-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          min-width: 0;
          margin-top: 25px;
        }

        .hospital-header h3 {
          margin-left: 6px;
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .hospital-info-group {
          display: flex;
          gap: 30px;
          align-items: flex-start;
          margin-top: 8px;
          min-width: 0;
        }

        .hospital-info-group.no-image {
          display: block;
          margin-left: 30px;
        }

        .hospital-image {
          width: 227px;
          height: 170px;
          max-width: 100%;
          object-fit: cover;
          border: 1px solid #ccc;
          flex-shrink: 0;
        }

        .hospital-details {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
          flex: 1;
        }

        p {
          font-size: 15px;
          font-weight: 300;
          margin: 4px 0;
        }

        .info {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-weight: 400;
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .info span {
          margin-right: 5px;
          font-weight: 600;
        }

        .icon {
          margin-top: 5px;
          flex-shrink: 0;
        }

        .phone-icon {
          margin-top: 4px;
          margin-left: 3px;
          flex-shrink: 0;
        }

        .message-block {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .message-title {
          font-weight: 600;
        }

        .message {
          overflow-wrap: anywhere;
        }

        .updated-at {
          text-align: right;
          font-size: 11px;
          color: #888;
          margin: 8px 0 0;
          overflow-wrap: anywhere;
        }

        .border {
          border: none;
          border-top: 1px solid #d5d7d8b7;
          margin-top: 25px;
        }

        .favorite-btn {
          all: unset;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .star {
          font-size: 35px;
          transition: transform 0.2s ease;
        }

        .star:hover {
          transform: scale(1.2);
        }

        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          margin: 20px 0 30px 0;
        }

        .pagination button {
          padding: 6px 12px;
          border: 1px solid #ccc;
          background: white;
          cursor: pointer;
        }

        .pagination button:hover {
          background: #978f8faf;
        }

        .pagination button.active {
          background: #2c7be5;
          color: white;
          font-weight: bold;
        }

        .pagination button:disabled {
          cursor: not-allowed;
          opacity: 0.5;
        }

        .dots {
          padding: 0 6px;
        }

        /* タブレット */
        @media (max-width: 768px) {
          .title-content {
            margin-left: 16px;
          }

          .hospital-item {
            margin-left: 16px;
            margin-right: 16px;
          }

          .hospital-info-group {
            gap: 18px;
          }

          .hospital-image {
            width: 190px;
            height: 145px;
          }

          .divider {
            margin: 16px 16px 0;
          }

          .pagination button {
            padding: 4px 8px;
            font-size: 13px;
          }
        }

        /* スマートフォン */
        @media (max-width: 600px) {
          .title-content {
            margin-left: 14px;
            margin-top: 16px;
          }

          .list-title {
            font-size: 20px;
          }

          .list-count {
            margin-top: 24px;
            margin-bottom: 18px;
            font-size: 14px;
          }

          .divider {
            margin: 14px 12px 0;
          }

          .hospital-item {
            margin-left: 12px;
            margin-right: 12px;
          }

          .hospital-header {
            margin-top: 20px;
          }

          .hospital-header h3 {
            font-size: 17px;
          }

          .star {
            font-size: 28px;
          }

          .hospital-info-group {
            flex-direction: column;
            gap: 12px;
          }

          .hospital-info-group.no-image {
            margin-left: 0;
          }

          .hospital-image {
            width: 100%;
            height: auto;
            aspect-ratio: 4 / 3;
          }

          .hospital-details {
            width: 100%;
          }

          p {
            font-size: 14px;
          }

          .info {
            gap: 6px;
          }

          .updated-at {
            font-size: 10px;
            margin-top: 10px;
          }

          .border {
            margin-top: 20px;
          }

          .pagination {
            gap: 4px;
            margin: 18px 8px 24px;
          }

          .pagination button {
            padding: 5px 8px;
            font-size: 12px;
          }
        }

        /* 小型スマートフォン */
        @media (max-width: 380px) {
          .list-title {
            font-size: 18px;
          }

          .hospital-header h3 {
            font-size: 15px;
          }

          .star {
            font-size: 25px;
          }

          .info {
            font-size: 13px;
          }

          .updated-at {
            font-size: 9px;
          }

          .pagination {
            gap: 3px;
          }

          .pagination button {
            padding: 4px 6px;
            font-size: 11px;
          }
        }
      `}</style>

    </div>
  );
};

export default HospitalList;
