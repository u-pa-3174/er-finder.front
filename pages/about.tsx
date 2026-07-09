import Image from "next/image";
import Link from "next/link";
import { LuMapPinned, LuMessageSquareText } from "react-icons/lu";
import { FaPhone, FaAmbulance } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";

const AboutPage = () => {
  return (
    <>
      <Header />
      <main className="about-page">

        <div className="hero">
          <img
            src="/hero1.png"
            alt="ER Finder"
            className="hero-image"
          />
        </div>

        <section className="description">
          <h2>ER Finder（イーアール・ファインダー）とは？</h2>

          <div className="card-and-text">
            <div className="sample-hospital">
              <h3 className="sample-name">福島市サンプル病院</h3>
              <div className="sample-content">
                <div className="sample-image-wrapper">
                  <Image
                    src="/h6.png"
                    alt="病院画像"
                    width={227}
                    height={170}
                    className="sample-image"
                  />
                </div>
                <div className="sample-body">
                  <p className="info">
                    <LuMapPinned size={20} className="icon" />
                    <span>住所: 福島県福島市〇〇町1-1</span>
                  </p>
                  <p className="info">
                    <FaPhone size={17} className="icon" />
                    <span>電話番号: 03-1234-5678</span>
                  </p>
                  <p className="info">
                    <FaAmbulance size={20} className="icon" />
                    <span>緊急搬送の可否: 可</span>
                  </p>
                  <p className="info">
                    <LuMessageSquareText size={20} className="icon" />
                    <span>病院からのメッセージ</span>
                  </p>
                  <p className="message-text">現在、通常診療を行っています。</p>
                </div>
              </div>
            </div>

            <div className="side-text">
              <p className="desc-text">
                福島県内の救急病院の救急搬送受入状況をリアルタイムで確認できるサービスです。
              </p>
            </div>
          </div>

          <div className="bottom-section">
            <div className="image-flow">
              <Image src="/phone1.png" alt="説明画像1" width={180} height={180} />
              <span className="arrow">→</span>
              <Image src="/phone2.png" alt="説明画像2" width={180} height={180} />
            </div>
            <div className="bottom-text">
              <p className="desc-text">
                電話で一軒ずつ問い合わせる手間と時間を省き、患者さんをより早く病院へ搬送できます。
              </p>
              <Link href="/" className="hospital-link">病院一覧はこちら</Link>
            </div>
          </div>

        </section>

        <section className="user-section">
          <div className="user-box">
            <h3>一般ユーザー向け</h3>
            <p>ログインすると病院のお気に入り登録・受入情報の変更通知が受け取れます。</p>
            <Link href="/register" className="btn">新規登録はこちら</Link>
          </div>
          <div className="user-box">
            <h3>医療機関向け</h3>
            <p>病院の救急搬送受入情報を掲載できます。</p>
            <Link href="/contact" className="btn">掲載希望の医療機関はこちら</Link>
          </div>
        </section>

        <style jsx>{`
          .about-page {
            background: #f4f7f9;
            padding-bottom: 80px;
          }

          .hero {
            margin-bottom: 60px;
          }

          .hero-image {
            width: 100%;
            height: auto;
            display: block;
          }

          .description {
            text-align: center;
            max-width: 1000px;
            margin: 0 auto 60px;
            padding: 0 20px;
          }

          .description h2 {
            font-size: 24px;
            margin-bottom: 30px;
          }

          .card-and-text {
            display: flex;
            gap: 40px;
            align-items: center;
            justify-content: center;
          }

          .sample-hospital {
            border: 1px solid #ccc;
            padding: 18px;
            background: #fff;
            flex-shrink: 0;
            width: 480px;
            text-align: left;
          }

          .sample-name {
            font-size: 18px;
            margin-bottom: 12px;
          }

          .sample-content {
            display: flex;
            gap: 20px;
            align-items: flex-start;
          }

          .sample-image-wrapper {
            flex-shrink: 0;
            line-height: 0;
          }

          .sample-image {
            object-fit: cover;
            border: 1px solid #ccc;
            display: block;
          }

          .sample-body {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .info {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
          }

          .icon {
            flex-shrink: 0;
          }

          .message-text {
            font-size: 14px;
            margin-left: 28px;
          }

          .side-text {
            max-width: 300px;
            text-align: center;
          }

          .desc-text {
            font-size: 17px;
            line-height: 1.8;
            
          }

          .bottom-section {
            margin-top: 120px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 40px;
          }

          .image-flow {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
          }

          .arrow {
            font-size: 24px;
            font-weight: bold;
          }

          .bottom-text {
            max-width: 300px;
            text-align: center;
          }

          .hospital-link {
            display: inline-block;
            margin-top: 12px;
            color: #2c7be5;
            font-weight: bold;
            font-size: 16px;
          }

          .user-section {
            display: flex;
            justify-content: center;
            gap: 40px;
            padding: 0 20px;
          }

          .user-box {
            width: 300px;
            background: #fff;
            border: 1px solid #ccc;
            border-radius: 10px;
            padding: 20px;
            text-align: center;
          }

          .user-box h3 {
            font-size: 16px;
            margin-bottom: 12px;
          }

          .user-box p {
            font-size: 14px;
            line-height: 1.6;
          }

          .btn {
            display: inline-block;
            margin-top: 15px;
            padding: 8px 16px;
            background: #2c7be5;
            color: #fff;
            border-radius: 6px;
            text-decoration: none;
            font-size: 14px;
          }

          .btn:hover {
            opacity: 0.85;
          }
        `}</style>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;