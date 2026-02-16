import React from "react";
import { FaRegComment } from "react-icons/fa6";

interface Props {
  searchText: string;
  setSearchText: (text: string) => void;
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
}

const SideBox: React.FC<Props> = ({
  searchText,
  setSearchText,
  selectedRegion,
  setSelectedRegion,
}) => {
  return (
    <aside className="side-box">
      <div className="info-section">
        <h3 className ="info-text1">
        [ 救急隊員の方へ ]
        </h3>
        <p>新規登録・ログインすると、病院のお気に入り登録・登録した病院の受け入れ情報変更の通知を受け取れます。</p>
        <h3 className ="info-text2">
        [ 病院関係者の方へ ]
        </h3>
        <p>受け入れ情報の掲載を希望される病院様はこちら</p>
      </div>
      <div className="icon-title-wrapper">
        <FaRegComment size={80} color="#00aaff" style={{ strokeWidth: 0.5 }} />
        <h3 className="title-text">病院を探す</h3>
      </div>

      <div className="divider-section">
        <div className="dashed-line" />
        <h3 className="search-title">フリーワードで探す</h3>
        <div className="search-wrapper">
          <input
            type="text"
            className="search-bar"
            placeholder="病院名で検索"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div className="dashed-line" />
      </div>
      
      <h3 className="search-title">地域から探す</h3>
      <select
        value={selectedRegion}
        onChange={(e) => setSelectedRegion(e.target.value)}
        className="select-box"
      >
        <option value="">すべての地域</option>
        <option value="福島市">福島市</option>
        <option value="郡山市">郡山市</option>
        <option value="会津若松市">会津若松市</option>
      </select>

    <style jsx>{`
       .side-box {
  width: 270px;
  background: #f5f5f5;
  border: 1px solid #ccc;
  padding: 16px;
}
  
        .icon-title-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
          margin-bottom: 16px;
        }

        .title-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          margin: 0;
          color: #000;
          font-weight: bold;
          font-size: 14px;
          pointer-events: none;
          user-select: none;
          white-space: nowrap;
          text-align: center;
        }

        .divider-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .dashed-line {
          width: 100%;
          border-top: 1px dashed #ccc;
        }

        .search-title {
          
          margin: 0px 140px 0px 0px;
          color: #000;
          font-weight: bold;
          font-size: 14px;
          pointer-events: none;
          user-select: none;
          white-space: nowrap;
          
        }

        .search-wrapper {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .search-bar {
          width: 100%;
          padding: 6px;
          font-size: 14px;
        }

        .select-box {
         margin-top: 5px;
          width: 160px;
          padding: 6px;
          font-size: 14px;
        }
     `}</style>
    </aside>
  );
};

export default SideBox;
