import Link from 'next/link';
import { IoHomeOutline } from 'react-icons/io5';
import { IoIosLogIn, IoIosLogOut } from 'react-icons/io';
import { FaHospitalSymbol } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';

const Header = () => {
  const [user, setUser] = useState(null);

  // ユーザー情報の取得
  useEffect(() => {
    const fetchUser = async () => {
      const uid = Cookies.get('uid');
      const client = Cookies.get('client');
      const accessToken = Cookies.get('access-token');

      if (uid && client && accessToken) {
        try {
          const res = await axios.get('http://localhost:3000/api/v1/login_user', {
            headers: {
              'uid': uid,
              'client': client,
              'access-token': accessToken,
            },
          });
          setUser(res.data);
        } catch (e) {
          setUser(null);
        }
      }
    };
    fetchUser();
  }, []);

  const handleLogout = () => {
    // ログアウト処理を書く（必要に応じて）
    setUser(null);
    Cookies.remove('uid');
    Cookies.remove('client');
    Cookies.remove('access-token');
  };

  const isLoggedIn = !!user;
  const hasHospital = user?.hospital_id;

  return (
    <header className="header">
      <div className="left-section">
        <div className="logo"><a></a></div>
        <div className="sub-title">救急搬送情報確認サービス</div>
      </div>

      {/* ▼ ログインしていないときだけ表示 */}
      {!isLoggedIn && (
        <>
          <div className="right-section">
            <p className="info-text">
              ログインすると、病院のお気に入り登録や、登録した病院の救急搬送受け入れ情報の変更通知を受け取ることができます。
              <Link href="/signup" className="signup-link">新規登録はこちら</Link>
            </p>
          </div>
          <div className="right-section2">
            <p className="hospital-info">
              救急搬送の受け入れ情報を掲載されたい病院様は<a href="#">こちら</a>
            </p>
          </div>
        </>
      )}

      {/* ▼ ナビゲーション */}
      <nav className="nav">
        {/* 自分の病院（hospital_idあり） */}
        {isLoggedIn && hasHospital && (
          <Link href={`/hospitals/${user.hospital_id}/edit`}>
            <button className="button">
              <FaHospitalSymbol style={{ fontSize: '60px', color: 'blue' }} />
              <span>自分の病院</span>
            </button>
          </Link>
        )}

        {/* お気に入り（hospital_idなし） */}
        {isLoggedIn && !hasHospital && (
          <Link href="/favorites">
            <button className="button">
              <FaHospitalSymbol style={{ fontSize: '60px', color: 'blue' }} />
              <span>お気に入り</span>
            </button>
          </Link>
        )}

        {/* ホームボタンは常に表示 */}
        <Link href="/">
          <button className="button">
            <IoHomeOutline style={{ fontSize: '60px', color: 'blue' }} />
            <span>ホーム</span>
          </button>
        </Link>

        {/* ログイン or ログアウトボタン */}
        {!isLoggedIn ? (
          <Link href="/login">
            <button className="button">
              <IoIosLogIn style={{ fontSize: '60px', color: 'blue' }} />
              <span>ログイン</span>
            </button>
          </Link>
        ) : (
          <button className="button" onClick={handleLogout}>
            <IoIosLogOut style={{ fontSize: '60px', color: 'blue' }} />
            <span>ログアウト</span>
          </button>
        )}
      </nav>

      {/* CSS（そのまま） */}
      <style jsx>{`
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 90px;
          padding: 0 24px;
          background-color: #ffffff;
          border-bottom: 1px solid #ddd;
          border-top: 6px solid #0070f3;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .left-section {
          display: flex;
          flex-direction: column;
          margin-left: 120px;
        }

        .logo {
          font-size: 40px;
          font-weight: 200px;
          
        }

        .sub-title {
          font-size: 12px;
          background-color: #0070f3;
          color: white;
          margin-left: -8px;
          padding: 2px 8px;
        }

        .right-section {
          flex: 1;
          margin-right: -130px;
          margin-left: -130px;
          max-width: 260px;
        }

        .info-text {
          font-size: 12px;
          color: #333;
          line-height: 1.4;
        }

        .right-section2 {
          flex: 1;
          margin-right: 180px;
          max-width: 115px;
        }

        .signup-link {
          color: #0070f3;
          text-decoration: underline;
        }

        .hospital-info {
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
          background-color: #cccccc;
          color: #333;
          border: none;
          border-radius: 0;
          cursor: pointer;
          font-size: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
      `}</style>
    </header>
  );
};

export default Header;
