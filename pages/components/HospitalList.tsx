import Link from 'next/link';

interface Hospital {
  id: number;
  image1: string;
  name: string;
  address: string;
  region: string;
  phone_number: string;
  is_favorited: boolean;
  emergency_transport: boolean;
  hospital_id: number;
}

interface Props {
  hospitals: Hospital[];
  isLoggedIn: boolean;
  updateFavorites: (id: number, isFavorited: boolean) => void;
  selectedRegion: string;
}

const HospitalList: React.FC<Props> = ({ hospitals, isLoggedIn, updateFavorites, selectedRegion }) => {
  const title = selectedRegion ? `${selectedRegion}の救急病院` : '福島県の救急病院';

  return (
    <div className="hospital-box">
      <h2 className="hospital-title">{title}</h2>
      <p className="hospital-count">{hospitals.length}件</p>
      <hr className="divider" />

      <ul>
        {hospitals.map((hospital) => (
          <li key={hospital.id} className="hospital-line">
            <Link href={`/${hospital.hospital_id}/edit`}>
              <h3>{hospital.name}</h3>
            </Link>
            <div className="hospital-info-box">
              <img src={hospital.image1} alt={`${hospital.name}の画像`} className="hospital-image" />
              <div className="hospital-details">
                <p>{hospital.region}</p>
                <p>{hospital.address}</p>
                <p>{hospital.phone_number}</p>
                <p>緊急搬送の可否: {hospital.emergency_transport ? '可' : '不可'}</p>
                {isLoggedIn && (
                  <button onClick={() => updateFavorites(hospital.id, hospital.is_favorited)}>
                    {hospital.is_favorited ? '★' : '☆'}
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .hospital-box {
          border: 2px solid #ccc;
          margin-left: 34px;
          padding: 20px;
          background-color: #fafafa;
          width: 100%;
        }

        .hospital-title {
          font-size: 20px;
          margin-bottom: 16px;
        }

        .hospital-count {
          margin-bottom: 24px;
          font-size: 16px;
          color: #666;
        }

        .divider {
          border: none;
          border-top: 4px solid #2c7be5;
          margin: 16px 0;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .hospital-line {
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid #2c7be5;
        }

        .hospital-line:last-child {
          border-bottom: none;
        }

        .hospital-info-box {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          margin-top: 8px;
        }

        .hospital-image {
          width: 6cm;
          height: 4.5cm;
          object-fit: cover;
          border: 1px solid #ccc;
        }

        .hospital-details {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        p {
          margin: 4px 0;
        }

        button {
          margin-top: 6px;
          padding: 4px 8px;
          font-size: 14px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default HospitalList;
