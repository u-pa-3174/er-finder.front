// pages/hospitals.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from './components/Layout';

type Hospital = {
  id: number;
  name: string;
  address: string;
  phone: string;
  emergency: boolean;
  message: string;
};

const Hospitals = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/v1/hospitals')
      .then((response) => {
        setHospitals(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the hospital data!", error);
      });
  }, []);

  return (
    <Layout>
      <h1>全国の病院・総合病院・大学病院</h1>
      <p>{hospitals.length}件を表示</p>
      <div className="hospital-list">
        {hospitals.map((hospital) => (
          <div key={hospital.id} className="hospital-item">
            <h2>{hospital.name}</h2>
            <p>住所: {hospital.address}</p>
            <p>電話番号: {hospital.phone}</p>
            <p>救急搬送: {hospital.emergency ? '可' : '不可'}</p>
            <p>病院からのメッセージ: {hospital.message}</p>
          </div>
        ))}
      </div>
      <style jsx>{`
        .hospital-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .hospital-item {
          margin: 20px 0;
          padding: 20px;
          border: 1px solid #ccc;
        }
      `}</style>
    </Layout>
  );
};

export default Hospitals;
