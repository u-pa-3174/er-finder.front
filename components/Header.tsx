import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IoHomeOutline,
  IoRefreshOutline,
  IoMenuOutline,
  IoCloseOutline,
} from "react-icons/io5";
import { IoIosLogIn, IoIosLogOut } from "react-icons/io";
import { FaHospitalSymbol } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

interface Notification {
  id: number;
  message: string;
  created_at: string;
}

interface Props {
  onRefresh?: () => void;
  notifications?: Notification[];
}

const Header = ({ onRefresh, notifications = [] }: Props) => {
  const { isLoggedIn, currentUser, isGeneralUser, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const hasHospital = currentUser?.hospital_id;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    return date.toLocaleString("ja-JP", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <header className="header">
      <div className="left-section">
        <div className="logo">
          <Link href="/about">
            <Image
              src="/ロゴ.jpg"
              alt="er-finder ロゴ"
              width={170}
              height={40}
              priority
            />
          </Link>
        </div>

        <div className="sub-title">イーアール・ファインダー</div>
      </div>

      {!isLoggedIn && (
        <div className="right-section">
          <p className="info-text">
            イーアール・ファインダーは、病院の救急搬送の可否をリアルタイムで確認できるサービスです。
          </p>
        </div>
      )}

      {/* PC用ナビ */}
      <nav className="nav">
        {onRefresh && (
          <button className="button" onClick={onRefresh}>
            <IoRefreshOutline
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>更新</span>
          </button>
        )}

        {isLoggedIn && hasHospital && (
          <Link
            href={`/hospitals/${currentUser.hospital_id}/edit`}
            className="button"
          >
            <FaHospitalSymbol
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>自分の病院</span>
          </Link>
        )}

        {isLoggedIn && !hasHospital && (
          <Link
            href="/favorites"
            className="button"
            style={{ textDecoration: "none" }}
          >
            <FaHospitalSymbol
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>お気に入り</span>
          </Link>
        )}

        <Link
          href="/"
          className="button"
          style={{ textDecoration: "none" }}
        >
          <IoHomeOutline
            style={{ fontSize: "60px", color: "blue" }}
          />
          <span>ホーム</span>
        </Link>

        {!isLoggedIn ? (
          <Link href="/login6" className="button">
            <IoIosLogIn
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>ログイン</span>
          </Link>
        ) : (
          <button className="button" onClick={logout}>
            <IoIosLogOut
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>ログアウト</span>
          </button>
        )}
      </nav>

      {/* スマホ用ハンバーガーボタン */}
      <button
        className="menu-toggle"
        onClick={() => setIsMenuOpen(true)}
      >
        <IoMenuOutline size={28} />
      </button>

      {/* オーバーレイ */}
      {isMenuOpen && (
        <div
          className="overlay"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* スマホ用メニュー */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setIsMenuOpen(false)}
        >
          <IoCloseOutline size={26} />
        </button>

        <ul className="menu-list">
          {onRefresh && (
            <li
              onClick={() => {
                onRefresh();
                setIsMenuOpen(false);
              }}
            >
              更新
            </li>
          )}

          {isLoggedIn && hasHospital && (
            <li>
              <Link
                href={`/hospitals/${currentUser.hospital_id}/edit`}
                onClick={() => setIsMenuOpen(false)}
              >
                自分の病院
              </Link>
            </li>
          )}

          {isLoggedIn && !hasHospital && (
            <li>
              <Link
                href="/favorites"
                onClick={() => setIsMenuOpen(false)}
              >
                お気に入り
              </Link>
            </li>
          )}

          <li>
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
            >
              ホーム
            </Link>
          </li>

          {!isLoggedIn ? (
            <li>
              <Link
                href="/login6"
                onClick={() => setIsMenuOpen(false)}
              >
                ログイン
              </Link>
            </li>
          ) : (
            <li
              onClick={() => {
                logout();
                setIsMenuOpen(false);
              }}
            >
              ログアウト
            </li>
          )}
        </ul>

        {isGeneralUser && (
          <div className="notification-box">
            <h3 className="notification-title">🔔 通知</h3>

            {notifications.length === 0 ? (
              <p className="no-notification">
                通知はありません
              </p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className="notification-item"
                >
                  <span className="notification-time">
                    {formatDate(n.created_at)}
                  </span>

                  <span className="notification-message">
                    {n.message}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 90px;
          padding: 0 24px;
          background-color: white;
          border-bottom: 1px solid #ddd;
          border-top: 6px solid #1883e78f;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .left-section {
          display: flex;
          flex-direction: column;
          margin-left: 110px;
        }

        .logo {
          margin-bottom: 0.5px;
        }

        .sub-title {
          font-size: 12px;
          text-align: center;
          background-color: #33a9eea2;
          color: white;
          width: 165px;
          margin-left: 3px;
        }

        .right-section {
          flex: 1;
          margin-right: 305px;
          max-width: 210px;
        }

        .info-text {
          font-size: 12px;
          color: #333;
          line-height: 1.4;
        }

        .nav {
          margin-right: 3cm;
          display: flex;
          gap: 3px;
          margin-left: -90px;
        }

        .button {
          width: 3cm;
          height: 90px;
          background-color: #cac5c5a1;
          color: #333;
          border: none;
          border-radius: 0;
          cursor: pointer;
          font-size: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-decoration: none;
        }

        .button:hover {
          background-color: #9e979794;
          cursor: pointer;
        }

        /* ハンバーガーボタン：PCでは隠す */
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: #333;
        }

        .overlay {
          display: none;
        }

        .mobile-menu {
          display: none;
        }

        @media (max-width: 768px) {
          .header {
            padding: 0 12px;
            height: 70px;
          }

          .left-section {
            margin-left: 0;
          }

          .right-section {
            display: none;
          }

          /* PC用ナビを隠す */
          .nav {
            display: none;
          }

          /* ハンバーガーボタンを表示 */
          .menu-toggle {
            display: block;
          }

          /* オーバーレイ */
          .overlay {
            display: block;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.4);
            z-index: 1900;
          }

          /* スマホ用メニュー本体 */
          .mobile-menu {
            display: block;
            position: fixed;
            top: 0;
            right: -100%;
            width: 75%;
            max-width: 300px;
            height: 100vh;
            background: #fff;
            z-index: 2000;
            transition: right 0.3s ease;
            overflow-y: auto;
            box-shadow: -2px 0 12px rgba(0, 0, 0, 0.15);
          }

          .mobile-menu.open {
            right: 0;
          }

          .close-btn {
            position: absolute;
            top: 12px;
            right: 12px;
            background: none;
            border: none;
            cursor: pointer;
            color: #333;
          }

          .menu-list {
            list-style: none;
            margin: 0;
            padding: 60px 0 0 0;
          }

          .menu-list li {
            padding: 16px 24px;
            border-bottom: 1px solid #eee;
            font-size: 15px;
            color: #333;
            cursor: pointer;
          }

          .menu-list li :global(a) {
            color: #333;
            text-decoration: none;
            display: block;
          }

          .notification-box {
            margin: 16px 20px;
            border-radius: 8px;
            overflow: hidden;
            border: 1px solid #e0eeff;
            background-color: #f5f9ff;
          }

          .notification-title {
            font-size: 13px;
            font-weight: bold;
            color: #fff;
            background-color: #2c7be5;
            padding: 8px 12px;
            margin: 0;
          }

          .notification-item {
            display: flex;
            flex-direction: column;
            gap: 2px;
            font-size: 13px;
            padding: 10px 12px;
            border-bottom: 1px solid #e0eeff;
          }

          .notification-item:last-child {
            border-bottom: none;
          }

          .notification-time {
            color: #999;
            font-size: 11px;
          }

          .notification-message {
            color: #333;
            line-height: 1.5;
          }

          .no-notification {
            font-size: 13px;
            color: #999;
            text-align: center;
            padding: 16px 0;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;