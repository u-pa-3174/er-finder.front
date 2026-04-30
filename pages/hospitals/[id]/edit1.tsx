import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface Hospital {
  id: number;
  name: string;
  address: string;
  phone_number: string;
  message: string;
  isFavorited: boolean;
  emergency_transport: boolean;
  image_url: string | null;
}

const EditHospitalPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:3000/api/v1/hospitals/${id}`)
        .then(response => response.json())
        .then(data => setHospital(data));
    }
  }, [id]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospital) return;

    const formData = new FormData();
    formData.append('hospital[name]', hospital.name);
    formData.append('hospital[address]', hospital.address);
    formData.append('hospital[phone_number]', hospital.phone_number || '');
    formData.append('hospital[message]', hospital.message || '');
    formData.append('hospital[emergency_transport]', String(hospital.emergency_transport));
    if (imageFile) {
      formData.append('hospital[hospital_image]', imageFile);
    }

    try {
      const response = await fetch(
        `http://localhost:3000/api/v1/hospitals/${id}`,
        { method: 'PATCH', body: formData }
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

  const currentImage = previewUrl || hospital.image_url;

  return (
    <div className="page">
      <div className="card">
        <h1 className="page-title">病院情報編集</h1>
        <hr className="divider" />

        <div className="content">

          {/* 左：画像 */}
          <div className="image-area">
            {currentImage ? (
              <img src={currentImage} alt={hospital.name} className="hospital-image" />
            ) : (
              <div className="no-image">画像なし</div>
            )}
          </div>

          {/* 右：情報 */}
          <div className="info-area">

            <div className="field">
              <span className="field-label">病院名</span>
              <input
                className="field-input"
                type="text"
                value={hospital.name}
                onChange={(e) => setHospital({ ...hospital, name: e.target.value })}
              />
            </div>

            <div className="field">
              <span className="field-label">住所</span>
              <input
                className="field-input"
                type="text"
                value={hospital.address}
                onChange={(e) => setHospital({ ...hospital, address: e.target.value })}
              />
            </div>

            <div className="field">
              <span className="field-label">電話番号</span>
              <input
                className="field-input"
                type="text"
                value={hospital.phone_number || ''}
                onChange={(e) => setHospital({ ...hospital, phone_number: e.target.value })}
              />
            </div>

            <div className="field">
              <span className="field-label">病院からのメッセージ</span>
              <textarea
                className="field-textarea"
                value={hospital.message || ''}
                onChange={(e) => setHospital({ ...hospital, message: e.target.value })}
                placeholder="例：現在2名の診療が終わり次第受け入れ可能です"
                rows={3}
              />
            </div>

            <div className="field">
              <span className="field-label">緊急搬送</span>
              <div className="toggle-buttons">
                <button
                  type="button"
                  className={`toggle-btn ${hospital.emergency_transport ? 'active-ok' : ''}`}
                  onClick={() => setHospital({ ...hospital, emergency_transport: true })}
                >
                  可
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${!hospital.emergency_transport ? 'active-ng' : ''}`}
                  onClick={() => setHospital({ ...hospital, emergency_transport: false })}
                >
                  不可
                </button>
              </div>
            </div>

            <div className="field">
              <span className="field-label">病院画像</span>
              <label className="upload-btn">
                📷 画像をアップロード
                <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
              </label>
            </div>

            <div className="submit-area">
              <button className="submit-btn" onClick={handleSubmit}>更新する</button>
              <button className="cancel-btn" type="button" onClick={() => router.push('/home3')}>キャンセル</button>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #f7f9fc;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        .card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 32px;
          width: 100%;
          max-width: 750px;
          box-shadow: 0 2px 12px rgba(26, 86, 219, 0.08);
        }

        .page-title {
          font-size: 20px;
          font-weight: 700;
          color: #1a56db;
          margin-bottom: 4px;
        }

        .divider {
          border: none;
          border-top: 3px solid #2c7be5;
          margin: 12px 0 24px;
          border-radius: 2px;
        }

        .content {
          display: flex;
          gap: 32px;
          align-items: flex-start;
        }

        .image-area {
          flex-shrink: 0;
        }

        .hospital-image {
          width: 240px;
          height: 180px;
          object-fit: cover;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }

        .no-image {
          width: 240px;
          height: 180px;
          background: #f1f5f9;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          font-size: 13px;
          border: 1px solid #e2e8f0;
        }

        .info-area {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .field-label {
          font-size: 12px;
          font-weight: 600;
          color: #94a3b8;
        }

        .field-input {
          font-size: 14px;
          color: #1a1a2e;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 6px 10px;
          outline: none;
          width: 100%;
        }

        .field-input:focus {
          border-color: #1a56db;
        }

        .field-textarea {
          font-size: 14px;
          color: #1a1a2e;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 10px;
          outline: none;
          width: 100%;
          resize: vertical;
          font-family: inherit;
          line-height: 1.6;
        }

        .field-textarea:focus {
          border-color: #1a56db;
        }

        .toggle-buttons {
          display: flex;
          gap: 8px;
        }

        .toggle-btn {
          padding: 6px 20px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          background: #f1f5f9;
          color: #94a3b8;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s;
        }

        .active-ok {
          background: #e6f7f1;
          color: #1b9e6e;
          border-color: #1b9e6e;
        }

        .active-ng {
          background: #fdecea;
          color: #e53935;
          border-color: #e53935;
        }

        .upload-btn {
          display: inline-block;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 6px 14px;
          font-size: 13px;
          cursor: pointer;
          color: #1a56db;
          transition: background 0.15s;
          width: fit-content;
        }

        .upload-btn:hover {
          background: #e8f0fe;
        }

        .submit-area {
          display: flex;
          gap: 10px;
          margin-top: 8px;
        }

        .submit-btn {
          background: #1a56db;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 10px 28px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .submit-btn:hover {
          background: #1240a0;
        }

        .cancel-btn {
          background: #f1f5f9;
          color: #5a6478;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 10px 28px;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.15s;
        }

        .cancel-btn:hover {
          background: #e2e8f0;
        }
      `}</style>
    </div>
  );
};

export default EditHospitalPage;