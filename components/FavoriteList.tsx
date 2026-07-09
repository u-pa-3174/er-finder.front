import Link from 'next/link';
import { LuMapPinned } from "react-icons/lu";
import { FaPhone } from "react-icons/fa6";
import { LuMessageSquareText } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { FaAmbulance } from "react-icons/fa";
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
                      style={{ marginTop: "3px", marginLeft: "3px", flexShrink: 0 }}
                    />
                    <span>電話番号:</span>{hospital.phone_number}
                  </p>

                  <p className="info">
                    <FaAmbulance className="icon" size={22} color="#717374" />
                    <span>緊急搬送の可否:</span> {hospital.emergency_transport ? '可' : '不可'}
                  </p>

                  <p className="info">
                    <LuMessageSquareText
                      className="message-icon"
                      size={22}
                      color="#717374"
                      style={{ marginTop: "4px", flexShrink: 0 }}
                    />
                    病院からのメッセージ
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
        }
        .hospital-info-group {
          display: flex;
          gap: 30px;
          align-items: flex-start;
          margin-top: 8px;
        }
        .hospital-info-group.no-image {
          display: block;
          margin-left: 30px;
        }
        .hospital-image {
          object-fit: cover;
          border: 1px solid #ccc;
        }
        .hospital-details {
          display: flex;
          flex-direction: column;
          gap: 6px;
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
        .border {
          border: none;
          border-top: 1px solid #2ca1e5;
          margin-top: 25px;
        }
        .favorite-btn {
          all: unset;
          cursor: pointer;
          display: inline-block;
        }
        .star {
          font-size: 100px;
          transition: transform 0.2s ease;
        }
        .star:hover {
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
};

export default FavoriteList;