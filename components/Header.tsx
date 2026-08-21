import Link from "next/link";
import Image from "next/image";
import {
  IoHomeOutline,
  IoRefreshOutline,
  IoSearchOutline,
} from "react-icons/io5";
import { IoIosLogIn, IoIosLogOut } from "react-icons/io";
import { FaHospitalSymbol } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

interface Props {
  onRefresh?: () => void;
  onOpenSidebar?: () => void;
}

const Header = ({ onRefresh, onOpenSidebar }: Props) => {
  const { isLoggedIn, currentUser, logout } = useAuth();

  const hasHospital = currentUser?.hospital_id;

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

      <nav className="nav">
        {/* 更新ボタン */}
        {onRefresh && (
          <button className="button" onClick={onRefresh}>
            <IoRefreshOutline
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>更新</span>
          </button>
        )}

        {/* 検索・絞り込みボタン（スマホ限定） */}
        {onOpenSidebar && (
          <button
            className="button sidebar-toggle"
            onClick={onOpenSidebar}
          >
            <IoSearchOutline
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>検索</span>
          </button>
        )}

        {/* 病院ユーザー */}
        {isLoggedIn && hasHospital && (
          <Link href={`/hospitals/${currentUser.hospital_id}/edit`}>
            <button className="button">
              <FaHospitalSymbol
                style={{ fontSize: "60px", color: "blue" }}
              />
              <span>自分の病院</span>
            </button>
          </Link>
        )}

        {/* 一般ユーザー */}
        {isLoggedIn && !hasHospital && (
          <Link href="/favorites" style={{ textDecoration: "none" }}>
            <button className="button">
              <FaHospitalSymbol
                style={{ fontSize: "60px", color: "blue" }}
              />
              <span>お気に入り</span>
            </button>
          </Link>
        )}

        {/* ホーム */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <button className="button">
            <IoHomeOutline
              style={{ fontSize: "60px", color: "blue" }}
            />
            <span>ホーム</span>
          </button>
        </Link>

        {/* ログイン・ログアウト */}
        {!isLoggedIn ? (
          <Link href="/login6">
            <button className="button">
              <IoIosLogIn
                style={{ fontSize: "60px", color: "blue" }}
              />
              <span>ログイン</span>
            </button>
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
        }

        .button:hover {
          background-color: #9e979794;
          cursor: pointer;
        }

        /* PCでは検索ボタンを隠す */
        .sidebar-toggle {
          display: none;
        }

        @media (max-width: 1024px) {
          .left-section {
            margin-left: 20px;
          }

          .right-section {
            display: none;
          }

          .nav {
            margin-right: 20px;
            margin-left: 0;
          }
        }

        @media (max-width: 768px) {
          .header {
            padding: 0 12px;
            height: 70px;
          }

          .left-section {
            margin-left: 0;
          }

          .button {
            width: auto;
            padding: 4px 8px;
            font-size: 12px;
          }

          .button :global(svg) {
            font-size: 32px !important;
          }

          /* スマホでは検索ボタンを表示 */
          .sidebar-toggle {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;