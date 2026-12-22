import { useState } from "react";
import { useRouter } from "next/router";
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
import { FaCircleInfo } from "react-icons/fa6";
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
  const router = useRouter();
  const { isLoggedIn, currentUser, isGeneralUser, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const hasHospital = currentUser?.hospital_id;
  const isHomePage = router.pathname === "/home";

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
      <div className="title-section">
        <div className="logo">
          <Link href="/about">
            <Image
              src="/サービスロゴ.jpg"
              alt="er-finder ロゴ"
              fill
              sizes="170px"
              style={{ objectFit: "contain" }}
              priority
            />
          </Link>
        </div>

        <div className="sub-title">イーアール・ファインダー</div>
      </div>

      {!isLoggedIn && (
        <div className="service-description">
          <p className="sd-text">
            イーアール・ファインダーは、福島県内の病院の救急搬送の可否を確認できるサービスです。
          </p>
        </div>
      )}

      <nav className="nav">
        {/* サービス紹介 */}
        <button
          className="button"
          onClick={() => router.push("/about")}
        >
          <FaCircleInfo style={{ fontSize: "60px", color: "blue" }} />
          <span>サービス紹介</span>
        </button>

        {onRefresh && (
          <button className="button" onClick={onRefresh}>
            <IoRefreshOutline style={{ fontSize: "60px", color: "blue" }} />
            <span>更新</span>
          </button>
        )}

        {isLoggedIn && hasHospital && (
          <button
            className="button"
            onClick={() =>
              router.push(`/hospitals/${currentUser.hospital_id}`)
            }
          >
            <FaHospitalSymbol style={{ fontSize: "60px", color: "blue" }} />
            <span>自分の病院</span>
          </button>
        )}

        {isLoggedIn && !hasHospital && (
          <button
            className="button"
            onClick={() => router.push("/favorites")}
          >
            <FaHospitalSymbol style={{ fontSize: "60px", color: "blue" }} />
            <span>お気に入り</span>
          </button>
        )}

        {!isHomePage && (
          <button className="button" onClick={() => router.push("/home")}>
            <IoHomeOutline style={{ fontSize: "60px", color: "blue" }} />
            <span>病院一覧</span>
          </button>
        )}

        {/* ログイン・ログアウト */}
        {!isLoggedIn ? (
          <button
            className="button"
            onClick={() => router.push("/login")}
          >
            <IoIosLogIn style={{ fontSize: "60px", color: "blue" }} />
            <span>ログイン</span>
          </button>
        ) : (
          <button className="button" onClick={logout}>
            <IoIosLogOut style={{ fontSize: "60px", color: "blue" }} />
            <span>ログアウト</span>
          </button>
        )}
      </nav>

      {/* サイドバー開閉ボタン */}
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

      {/* レスポンシブ用メニュー */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setIsMenuOpen(false)}
        >
          <IoCloseOutline size={26} />
        </button>

        <ul className="menu-list">
          {/* サービス紹介 */}
          <li>
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
            >
              サービス紹介
            </Link>
          </li>

          {/* 更新 */}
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

          {/* 病院関係者 */}
          {isLoggedIn && hasHospital && (
            <li>
              <Link
                href={`/hospitals/${currentUser.hospital_id}`}
                onClick={() => setIsMenuOpen(false)}
              >
                自分の病院
              </Link>
            </li>
          )}

          {/* 一般ユーザー */}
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

          {/* ホーム */}
          {!isHomePage && (
            <li>
              <Link
                href="/home"
                onClick={() => setIsMenuOpen(false)}
              >
                ホーム
              </Link>
            </li>
          )}

          {/* ログイン・ログアウト */}
          {!isLoggedIn ? (
            <li>
              <Link
                href="/login"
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

        {/* 通知 */}
        {isGeneralUser && (
          <div className="notification-box">
            <h3 className="notification-title">通知</h3>

            {notifications.length === 0 ? (
              <p className="no-notification">通知はありません</p>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className="notification-item">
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

        .title-section {
          display: flex;
          flex-direction: column;
          margin-left: 110px;
        }

        .logo {
          position: relative;
          width: 170px;
          height: 40px;
          margin-bottom: 0.5px;
        }

        .sub-title {
          font-size: 12px;
          text-align: center;
          background-color: #33a9eea2;
          color: white;
          width: 165px;
          margin-left: 3px;
          white-space: nowrap;
        }

        .service-description {
          flex: 1;
          margin-right: 305px;
          max-width: 210px;
        }

        .sd-text {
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
        }

        .button:hover {
          background-color: #9e979794;
          cursor: pointer;
        }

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

        @media (max-width: 1024px) {
          .title-section {
            margin-left: 24px;
          }

          .service-description {
            margin-right: 24px;
          }

          .nav {
            margin-left: 0;
            margin-right: 24px;
          }
        }

        @media (max-width: 768px) {
          .header {
            padding: 0 12px;
            height: 70px;
          }

          .title-section {
            margin-left: 8px;
          }

          .logo {
            width: 130px;
            height: 32px;
          }

          .sub-title {
            width: 125px;
            font-size: 10px;
          }

          .service-description {
            display: none;
          }

          .nav {
            display: none;
          }

          .menu-toggle {
            display: block;
          }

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

        @media (max-width: 380px) {
          .logo {
            width: 120px;
            height: 30px;
          }

          .sub-title {
            width: 115px;
            font-size: 9px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;