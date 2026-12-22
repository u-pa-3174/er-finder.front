
import Link from 'next/link';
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
  message: string;
  hospital_id: number;
}

interface Props {
  hospitals: Hospital[];
  updateFavorites: (id: number, isFavorited: boolean) => void;
}

const FavoriteList: React.FC<Props> = ({ hospitals, updateFavorites }) => {
  return (
    <div className="hospital-box">
      <div className="title-content">
        <h1 className="list-title">お気に入り病院</h1>
        <p className="list-count">{hospitals.length}件を表示</p>
      </div>

      <hr className="divider" />

      {hospitals.length === 0 ? (
        <p className="empty">お気に入り登録された病院はありません。</p>
      ) : (
        <ul>
          {hospitals.map((hospital) => (
            <li key={hospital.id} className="hospital-item">

              <div className="hospital-header">
                <h3>
                  <Link href={`/${hospital.hospital_id}/edit`}>
                    {hospital.name}
                  </Link>
                </h3>

                <button
                  onClick={() => updateFavorites(hospital.id, hospital.is_favorited)}
                  className="favorite-btn"
                >
                  <FaStar
                    className="star"
                    color={hospital.is_favorited ? "#f5a623" : "#ccc"}
                  />
                </button>
              </div>

              <div className={`hospital-info-group ${!hospital.image_url ? "no-image" : ""}`}>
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
                    <LuMapPinned className="icon" size={20} color="#484a4bab" />
                    <span>住所:</span> {hospital.address}
                  </p>

                  <p className="info">
                    <FaPhone
                      className="phone-icon"
                      size={17}
                      color="#717374"
                    />
                    <span>電話番号:</span>{hospital.phone_number}
                  </p>

                  <p className="info">
                    <FaAmbulance className="icon" size={22} color="#717374" />
                    <span>緊急搬送の可否:</span> {hospital.emergency_transport ? '可' : '不可'}
                  </p>

                  <p className="info message-info">
                    <LuMessageSquareText
                      className="message-icon"
                      size={22}
                      color="#717374"
                    />
                    <span>病院からのメッセージ</span>
                    <br />
                    {hospital.message}
                  </p>
                </div>
              </div>

              <hr className="border" />
            </li>
          ))}
        </ul>
      )}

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

        .list-count {
          margin-top: 40px;
          margin-bottom: 24px;
          font-size: 16px;
          color: #666;
        }

        .divider {
          border: none;
          border-top: 4px solid #2ca1e5;
          margin: 16px 20px;
        }

        .empty {
          margin: 40px 20px;
          color: #666;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .hospital-item {
          margin-left: 20px;
          margin-right: 20px;
          margin-bottom: 20px;
          padding-bottom: 12px;
        }

        .hospital-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .hospital-header h3 {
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
          font-weight: 350;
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

        .icon {
          margin-top: 5px;
          flex-shrink: 0;
        }

        .phone-icon {
          margin-top: 4px;
          margin-left: 3px;
          flex-shrink: 0;
        }

        .message-info {
          flex-wrap: wrap;
        }

        .message-icon {
          margin-top: 4px;
          flex-shrink: 0;
        }

        .border {
          border: none;
          border-top: 1px solid #2ca1e5;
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

        /* タブレット */
        @media (max-width: 768px) {
          .hospital-info-group {
            gap: 18px;
          }

          .hospital-image {
            width: 190px;
            height: 145px;
          }

          .title-content {
            margin-left: 16px;
          }

          .hospital-item {
            margin-left: 16px;
            margin-right: 16px;
          }
        }

        /* スマートフォン */
        @media (max-width: 600px) {
          .title-content {
            margin-left: 14px;
            margin-top: 16px;
          }

          .list-title {
            font-size: 22px;
          }

          .list-count {
            margin-top: 24px;
            margin-bottom: 18px;
            font-size: 14px;
          }

          .divider {
            margin: 14px 12px;
          }

          .hospital-item {
            margin-left: 12px;
            margin-right: 12px;
            margin-bottom: 16px;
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

          .border {
            margin-top: 20px;
          }
        }

        /* 小型スマートフォン */
        @media (max-width: 380px) {
          .list-title {
            font-size: 20px;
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
        }
      `}</style>
    </div>
  );
};

export default FavoriteList;