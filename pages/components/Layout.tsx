// components/Layout.tsx
import { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import Cookies from 'js-cookie';

type LayoutProps = {
  children: ReactNode;
};

interface Notification {
  id: number;
  message: string;
  read: boolean;
  created_at: string;
}

const Layout = ({ children }: LayoutProps) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const authHeaders = {
    'Content-Type': 'application/json',
    'access-token': Cookies.get('access-token') || '',
    client: Cookies.get('client') || '',
    uid: Cookies.get('uid') || '',
  };

  const fetchNotifications = async () => {
    try {
      const response = await axios.get<Notification[]>('http://localhost:3000/api/v1/notifications', {
        headers: authHeaders,
      });
      setNotifications(response.data);
    } catch (error) {
      console.error('通知の取得に失敗しました:', error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="layout">
      <aside className="sidebar">
       
       <h2 className="exo-title">ER Finder</h2>
        <ul>
          <li><Link href="/">ホーム</Link></li>
          <li><Link href="/new">新規登録</Link></li>
          <li><Link href="/login">ログイン</Link></li>
          <li><Link href="/contact">お問い合わせ</Link></li>
        </ul>
       

        <div className="notification-section">
          <h3 className="notification-title">🔔 通知一覧</h3>
          <div className="notification-list">
            {notifications.length === 0 ? (
              <p>通知はありません</p>
            ) : (
              notifications.map((notification) => (
                <p key={notification.id}>
                  {notification.message}
                </p>
              ))
            )}
          </div>
        </div>
      </aside>

      <main className="content">
        {children}
      </main>

      <style jsx>{`
        .layout {
          display: flex;
          height: 100vh;
        }

        .content {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
        }

        .sidebar {
          width: 250px;
          padding: 20px;
          padding-top: 90px; /* ←ここで下にずらす */
          background: #f4f4f4;
          overflow-y: auto;
          height: 100vh;
          text-align: center;
        }

        

        ul {
          list-style: none;
          padding: 0;
        }

        .exo-title {
          font-family: 'Exo', sans-serif;
          font-weight: 700;
          color: #0070f3;
          font-size: 24px;
        }

        li {
          margin: 10px 0;
        }

        a {
          text-decoration: none;
          color: #0070f3;
        }

        a:hover {
          text-decoration: underline;
        }

        .notification-section {
          margin-top: 30px;
        }

        .notification-title {
          font-size: 16px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .notification-list {
          max-height: 150px;
          overflow-y: auto;
          font-size: 13px;
          background: #ffffff;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 8px;
        }

        .notification-list p {
          margin: 5px 0;
        }
      `}</style>
    </div>
  );
};

export default Layout;
