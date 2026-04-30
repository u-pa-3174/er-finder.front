import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface Hospital {
  id: number;
  name: string;
  address: string;
  isFavorited: boolean;
  emergency_transport: boolean;
}

const EditHospitalPage = () => {
  const router = useRouter();
  const { id } = router.query; // ★ idを取得
  const [hospital, setHospital] = useState<Hospital | null>(null);

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:3000/api/v1/hospitals/${id}`)
        .then(response => response.json())
        .then(data => setHospital(data));
    }
  }, [id]);

  const handleEmergencyTransportToggle = () => {
    if (!hospital) return;

    const updatedHospital = {
      ...hospital,
      emergency_transport: !hospital.emergency_transport
    };

    setHospital(updatedHospital);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospital) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/v1/hospitals/${id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(hospital),
        }
      );

      if (response.ok) {
        router.push('/home3');
      } else {
        console.error('Failed to update hospital');
      }
    } catch (error) {
      console.error('Failed to update hospital:', error);
    }
  };

  if (!hospital) return <p>Loading...</p>;

  return (
    <div>
      
      <h1>病院情報編集</h1>

      <form onSubmit={handleSubmit}>
        <label>
          病院名:
          <input type="text" value={hospital.name} readOnly />
        </label>

        <label>
          住所:
          <input type="text" value={hospital.address} readOnly />
        </label>

        <label>
          緊急搬送可否:
          <button type="button" onClick={handleEmergencyTransportToggle}>
            {hospital.emergency_transport ? '可能' : '不可能'}
          </button>
        </label>

        <button type="submit">更新</button>
      </form>
    </div>
  );
};

export default EditHospitalPage;