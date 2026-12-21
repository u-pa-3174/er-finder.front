import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { LuMapPinned, LuMessageSquareText } from "react-icons/lu";
import { FaPhone } from "react-icons/fa6";
import { FaAmbulance } from "react-icons/fa";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { fetchHospitalApi, HospitalDetail } from "../../../lib/api";

const HospitalDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [hospital, setHospital] = useState<HospitalDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);

  useEffect(() => {
    if (!router.isReady) return;

    fetchHospitalApi(Number(id))
      .then((data) => setHospital(data))
      .catch((error: any) => setErrorStatus(error.response?.status ?? 0))
      .finally(() => setLoading(false));
  }, [router.isReady, id]);

  const errorMessage =
    errorStatus === 401
      ? "ログインが必要です。"
      : errorStatus === 403
      ? "このページは、この病院の管理者のみ閲覧できます。"
      : errorStatus === 404
      ? "病院が見つかりませんでした。"
      : "データを取得できませんでした。";

  return (
    <>
      <Header />

      <main className="page">
        <div className="card">
          {loading && <p className="status">読み込み中…</p>}

          {!loading && !hospital && (
            <>
              <p className="status">{errorMessage}</p>
              <div className="error-actions">
                {errorStatus === 401 && (
                  <button className="back-btn" onClick={() => router.push("/login6")}>
                    ログインする
                  </button>
                )}
                <button className="back-btn" onClick={() => router.push("/")}>
                  ← 一覧にもどる
                </button>
              </div>
            </>
          )}

          {!loading && hospital && (
            <>
              <div className="top-bar">
                <button className="back-btn" onClick={() => router.push("/")}>
                  ← 一覧にもどる
                </button>
                <button
                  className="edit-btn"
                  onClick={() => router.push(`/hospitals/${hospital.id}/edit`)}
                >
                  編集する
                </button>
              </div>

              <h1 className="name">{hospital.name}</h1>
              <hr className="divider" />

              <div className="body">
                {hospital.image_url && (
                  <div className="image-area">
                    <Image
                      src={hospital.image_url}
                      alt={`${hospital.name}の画像`}
                      width={320}
                      height={240}
                      style={{
                        width: "100%",
                        height: "auto",
                        objectFit: "cover",
                        border: "1px solid #ccc",
                      }}
                    />
                  </div>
                )}

                <div className="details">
                  <div
                    className={`transport ${
                      hospital.emergency_transport ? "ok" : "ng"
                    }`}
                  >
                    <FaAmbulance size={22} />
                    <span>
                      緊急搬送 {hospital.emergency_transport ? "受け入れ可" : "受け入れ不可"}
                    </span>
                  </div>

                  <div className="info">
                    <LuMapPinned
                      size={20}
                      color="#484a4bab"
                      style={{ flexShrink: 0, marginTop: 3 }}
                    />
                    <div>
                      <div className="label">住所</div>
                      <div>{hospital.address}</div>
                    </div>
                  </div>

                  <div className="info">
                    <FaPhone
                      size={17}
                      color="#717374"
                      style={{ flexShrink: 0, marginTop: 4 }}
                    />
                    <div>
                      <div className="label">電話番号</div>
                      {hospital.phone_number ? (
                        <a className="tel" href={`tel:${hospital.phone_number}`}>
                          {hospital.phone_number}
                        </a>
                      ) : (
                        <span>未登録</span>
                      )}
                    </div>
                  </div>

                  <div className="info">
                    <LuMessageSquareText
                      size={22}
                      color="#717374"
                      style={{ flexShrink: 0, marginTop: 3 }}
                    />
                    <div>
                      <div className="label">病院からのメッセージ</div>
                      <div className="message">
                        {hospital.message || "メッセージはありません"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .page {
          background-color: #32a4e636;
          padding: 30px 16px;
          min-height: 70vh;
        }

        .card {
          max-width: 760px;
          margin: 0 auto;
          background: #fff;
          border: 2px solid #ccc;
          padding: 24px 28px 32px;
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .error-actions {
          display: flex;
          justify-content: center;
          gap: 24px;
        }

        .back-btn {
          background: none;
          border: none;
          color: #2c7be5;
          font-size: 14px;
          cursor: pointer;
          padding: 0;
        }

        .back-btn:hover {
          text-decoration: underline;
        }

        .edit-btn {
          background: #1a56db;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 6px 16px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .edit-btn:hover {
          background: #1240a0;
        }

        .name {
          font-size: 26px;
          font-weight: 500;
          margin: 0;
        }

        .divider {
          border: none;
          border-top: 4px solid #2ca1e5;
          margin: 16px 0 24px;
        }

        .body {
          display: flex;
          gap: 30px;
          align-items: flex-start;
        }

        .image-area {
          width: 320px;
          flex-shrink: 0;
        }

        .details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .transport {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: fit-content;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          border: 1px solid;
        }

        .transport.ok {
          color: #1b9e6e;
          background: #e6f7f1;
          border-color: #1b9e6e;
        }

        .transport.ng {
          color: #e53935;
          background: #fdecea;
          border-color: #e53935;
        }

        .info {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          font-size: 15px;
        }

        .label {
          font-size: 12px;
          font-weight: 600;
          color: #94a3b8;
          margin-bottom: 2px;
        }

        .tel {
          color: #2c7be5;
          text-decoration: none;
        }

        .tel:hover {
          text-decoration: underline;
        }

        .message {
          white-space: pre-wrap;
          line-height: 1.7;
        }

        .status {
          text-align: center;
          color: #666;
          padding: 40px 0 20px;
        }

        @media (max-width: 768px) {
          .card {
            padding: 16px;
          }

          .name {
            font-size: 20px;
          }

          .body {
            flex-direction: column;
          }

          .image-area {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default HospitalDetailPage;