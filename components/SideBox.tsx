import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";

interface Notification {
  id: number;
  message: string;
  created_at: string;
}

interface Props {
  searchText: string;
  setSearchText: (text: string) => void;
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
  notifications: Notification[];
}

const SideBox: React.FC<Props> = ({
  searchText,
  setSearchText,
  selectedRegion,
  setSelectedRegion,
  notifications,
}) => {
  const { isLoggedIn, isGeneralUser } = useAuth();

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
    <aside className="side-box">
      <div className="pc-only">
        {!isLoggedIn && (
          <>
            <div className="info-section">
              <div className="image">
                <Image
                  src="/救急隊員の方へ.png"
                  alt="救急隊員の方へ"
                  width={170}
                  height={110}
                  priority
                  style={{ display: "block", margin: "0 auto" }}
                />
              </div>

              <p className="info-text">
                新規登録・ログインすると、病院のお気に入り登録・登録した病院の受け入れ情報変更の通知を受け取れます。
                登録は<Link href="https://er-finder-front.vercel.app/SignUp">こちら</Link>
              </p>
            </div>

            <div className="info-section2">
              <div className="image">
                <Image
                  src="/病院関係者の方へ.png"
                  alt="病院関係者の方へ"
                  width={170}
                  height={110}
                  priority
                  style={{ display: "block", margin: "0 auto" }}
                />
              </div>

              <p className="info-text">
                受け入れ情報の掲載を希望される病院様は
                <Link href="https://er-finder-front.vercel.app/AdminRegister">こちら</Link>
              </p>
            </div>
          </>
        )}

        <div className="icon-title-wrapper">
          <Image
            src="/病院を探す.png"
            alt="病院を探す"
            width={160}
            height={110}
            priority
            style={{ display: "block", margin: "0 auto" }}
          />
        </div>
      </div>

      {/* レスポンシブ版 */}
      <div className="mobile-only">
        {!isLoggedIn && (
          <>
            <div className="info-block-mobile">
              <p className="info-title-mobile">救急隊員の方へ</p>

              <p className="info-text-mobile">
                新規登録・ログインすると、病院のお気に入り登録・登録した病院の受け入れ情報変更の通知を受け取れます。
                登録は<Link href="https://er-finder-front.vercel.app/SignUp">こちら</Link>
              </p>
            </div>

            <hr className="dashed-divider" />

            <div className="info-block-mobile">
              <p className="info-title-mobile">病院関係者の方へ</p>

              <p className="info-text-mobile">
                受け入れ情報の掲載を希望される病院様は
                <Link href="https://er-finder-front.vercel.app/AdminRegister">こちら</Link>
              </p>
            </div>
          </>
        )}

        <hr className="divider" />

        <p className="info-title-mobile search-heading">病院を探す</p>

        <hr className="dashed-divider" />
      </div>

      {/* フリーワード検索 */}
      <div className="search-frame">
        <h3 className="search-title">フリーワードで探す</h3>

        <input
          type="text"
          className="search-bar"
          placeholder="病院名で検索"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* 地域検索 */}
      <div className="search-frame">
        <h3 className="search-title">地域から探す</h3>

        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="select-box"
        >
          <option value="">福島県全域</option>
          <option value="福島市">福島市</option>
          <option value="郡山市">郡山市</option>
          <option value="会津若松市">会津若松市</option>
          <option value="須賀川市">須賀川市</option>
          <option value="いわき市">いわき市</option>
          <option value="相馬市">相馬市</option>
        </select>
      </div>

      {/* クリア */}
      <div className="search-frame clear-frame">
        <p
          className="clear-text"
          onClick={() => {
            setSearchText("");
            setSelectedRegion("");
          }}
        >
          すべてをクリア
        </p>
      </div>

      {/* 通知：PCのみ */}
      <div className="pc-only">
        {isGeneralUser && (
          <div className="notification-box">
            <h3 className="notification-title">通知</h3>

            {notifications.length === 0 ? (
              <p className="no-notification">通知はありません</p>
            ) : (
              notifications.map((notification) => (
                <div key={notification.id} className="notification-item">
                  <span className="notification-time">
                    {formatDate(notification.created_at)}
                  </span>

                  <span className="notification-message">
                    {notification.message}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .side-box {
          width: 340px;
          background-color: #ffffff;
          border: 1px solid #ccc;
          height: fit-content;
        }

        .pc-only {
          display: block;
        }

        .mobile-only {
          display: none;
        }

        .info-section {
          border-bottom: 1px solid #2c7be5;
        }

        .image {
          margin-top: 16px;
        }

        .info-text {
          font-size: 13px;
          line-height: 1.6;
          margin: 13px 10px;
          color: #666;
        }

        .info-section2 {
          border-bottom: 1px solid #2c7be5;
          text-align: center;
        }

        .info-block-mobile {
          padding: 12px 16px;
        }

        .info-title-mobile {
          font-size: 14px;
          font-weight: bold;
          color: #33a9ee;
          margin: 0 0 6px 0;
          text-align: center;
        }

        .info-text-mobile {
          font-size: 13px;
          line-height: 1.6;
          color: #666;
          margin: 0;
          text-align: center;
        }

        .search-heading {
          margin: 12px 0 0 0;
        }

        .divider {
          border: none;
          border-top: 1px solid #2c7be5;
          margin: 0;
        }

        .dashed-divider {
          height: 1px;
          border: none;
          background-image: linear-gradient(
            to right,
            #ccc 40%,
            transparent 40%
          );
          background-size: 8px 1px;
          background-repeat: repeat-x;
          margin: 8px 0 0 0;
        }

        .icon-title-wrapper {
          text-align: center;
          padding: 12px 0;
          line-height: 0;
          background-image: linear-gradient(
            to right,
            #ccc 40%,
            transparent 40%
          );
          background-size: 8px 1px;
          background-repeat: repeat-x;
          background-position: bottom;
        }

        .search-frame {
          padding: 20px 25px;
          background-image: linear-gradient(
            to right,
            #ccc 40%,
            transparent 40%
          );
          background-size: 8px 1px;
          background-repeat: repeat-x;
          background-position: bottom;
        }

        .clear-frame {
          background-image: none;
        }

        .search-title {
          color: #7a7878;
          font-weight: bold;
          font-size: 14px;
          margin-bottom: 8px;
        }

        .search-bar {
          width: 100%;
          padding: 6px;
          font-size: 14px;
          box-sizing: border-box;
        }

        .select-box {
          width: 100%;
          padding: 6px;
          font-size: 14px;
          box-sizing: border-box;
        }

        .clear-text {
          font-size: 13px;
          color: #2c7be5;
          text-align: center;
          cursor: pointer;
          margin: 0;
        }

        .clear-text:hover {
          text-decoration: underline;
        }

        .notification-box {
          margin: 16px 12px;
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

        @media (max-width: 768px) {
          .side-box {
            width: 100%;
            order: -1;
          }

          .pc-only {
            display: none;
          }

          .mobile-only {
            display: block;
          }

          .dashed-divider,
          .search-frame,
          .icon-title-wrapper {
            background-size: 12px 1px;
          }
        }
      `}</style>
    </aside>
  );
};

export default SideBox;
