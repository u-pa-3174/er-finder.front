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
            src="/hero.png"
            alt="ER Finder"
            className="hero-image"
          />
        </div>

        <section className="description">

          <div className="description-logo">
            <Image
              src="/infoロゴ.png"
              alt="ER Finderとは"
              width={407}
              height={90}
              className="sample-image"
            />
          </div>

          <div className="description-section1">
            <div className="sample-hospital">
              <h3 className="sample-name">
                福島市サンプル病院
              </h3>
              
              <div className="sample-content">
                <div className="sample-image-wrapper">
                  <Image
                    src="/SampleHospital.png"
                    alt="病院画像"
                    width={257}
                    height={170}
                    className="sample-image"
                  />
                </div>

                <div className="sample-info-block">
                  <p className="info">
                    <LuMapPinned
                      size={20}
                      className="icon"
                    />
                    <span>
                      住所: 福島県福島市〇〇町1
                    </span>
                  </p>

                  <p className="info">
                    <FaPhone
                      size={14}
                      className="icon"
                      style={{
                        marginTop: "2px",
                        marginLeft: "1px",
                        marginRight: "5px",
                        flexShrink: 0,
                      }}
                    />
                    <span>
                      電話番号: 03-1234-5678
                    </span>
                  </p>

                  <p className="info">
                    <FaAmbulance
                      size={20}
                      className="icon"
                    />
                    <span>
                      緊急搬送の可否: 可
                    </span>
                  </p>

                  <p className="info">
                    <LuMessageSquareText
                      size={19}
                      className="icon"
                      style={{
                        marginTop: "5px",
                        marginLeft: "1px",
                        flexShrink: 0,
                      }}
                    />
                    <span>
                      病院からのメッセージ
                    </span>
                  </p>

                  <p className="message-text">
                    現在、受け入れ可能です。
                  </p>

                </div>
              </div>
            </div>


            <div className="side-description1">
              <p className="sd-text1">
                福島県内の救急病院の、救急搬送受入状況を確認できるサービスです。
              </p>
            </div>

          </div>


          <div className="description-section2">

            
            <div className="image-flow">
              
              <Image
                src="/before.png"
                alt="説明画像1"
                width={230}
                height={230}
              />

              <span className="arrow">
                ⇒
              </span>

              <Image
                src="/after.png"
                alt="説明画像2"
                width={230}
                height={230}
              />

            </div>


            <div className="side-description2">

              <p className="sd-text2">
                電話で一軒ずつ問い合わせる手間と時間を省き、患者さんをより早く病院へ搬送できます。
              </p>

              <Link
                href="/"
                className="hospital-link"
              >
                病院一覧はこちら
              </Link>

            </div>

          </div>

        </section>


        <section className="user-description-section">

          <div className="user-box">
            <h3>
              救急隊員の方へ
            </h3>

            <p>
              ログインすると病院のお気に入り登録・受入情報の変更通知が受け取れます。
            </p>

            <Link
              href="https://er-finder-front.vercel.app/SignUp"
              className="btn"
            >
              新規登録はこちら
            </Link>
          </div>


          <div className="user-box">
            <h3>
              病院関係者の方へ
            </h3>

            <p>
              病院の救急搬送受入情報を掲載できます。
            </p>

            <Link
              href="https://er-finder-front.vercel.app/AdminRegister"
              className="btn"
            >
              掲載希望の医療機関はこちら
            </Link>
          </div>

        </section>


        <style jsx>{`
          .about-page {
            background: #f4f7f9;
            padding-bottom: 80px;
          }

          .hero {
            margin-bottom: 160px;
          }

          .hero-image {
            width: 100%;
            height: auto;
            display: block;
          }

          .description {
            max-width: 1000px;
            margin: 0 auto 60px;
            padding: 0 20px;
          }

          .description-logo {
            text-align: center;
            margin-bottom: 20px;
          }

          .description-section1 {
            display: flex;
            gap: 60px;
            align-items: center;
            justify-content: center;
            margin-left: 70px;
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

          .sample-info-block {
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

          .side-description1 {
            max-width: 300px;
          }

          .sd-text1 {
            font-size: 20px;
            font-weight: 700;
            color: #2268c4;
            line-height: 1.8;
          }

          .description-section2 {
            margin-top: 170px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 70px;
            margin-left: 80px;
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

          .side-description2 {
            max-width: 300px;
          }

          .sd-text2 {
            font-size: 21px;
            line-height: 1.8;
            font-weight: 700;
            color: #1b5cb1;
          }

          .hospital-link {
            display: inline-block;
            margin-top: 12px;
            color: #2c7be5;
            font-weight: bold;
            font-size: 16px;
          }

          .user-description-section {
            margin-top: 170px;
            display: flex;
            justify-content: center;
            gap: 40px;
            padding: 0 20px;
          }

          .user-box {
            width: 300px;
            background: #fff;
            border: 1px solid #ccc;
            padding: 20px;
            text-align: center;
          }

          .user-box h3 {
            font-size: 18px;
            margin-bottom: 12px;
            color: #1359b4;
          }

          .user-box p {
            font-size: 14px;
            line-height: 1.6;
            font-weight: 500;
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


          @media (max-width: 768px) {
            .hero {
              margin-bottom: 60px;
            }

            .hero-image {
              width: 100%;
              height: auto;
            }

            .description {
              width: 100%;
              max-width: none;
              padding: 0 16px;
              box-sizing: border-box;
            }

            .description-logo {
              margin-bottom: 20px;
            }

            .description-logo :global(img) {
              width: 100%;
              max-width: 320px;
              height: auto;
            }

            .description-section1 {
              flex-direction: column;
              gap: 15px;
              margin-left: 0;
              width: 100%;
            }

            .sample-hospital {
              width: 100%;
              max-width: 480px;
              box-sizing: border-box;
              padding: 15px;
            }

            .sample-content {
              gap: 15px;
            }

            .sample-image {
              width: 180px;
              height: auto;
            }

            .sample-info-block {
              gap: 8px;
            }

            .info {
              font-size: 13px;
            }

            .message-text {
              font-size: 13px;
              margin-left: 0;
            }

            .side-description1 {
              width: 100%;
              max-width: 480px;
            }

            .sd-text1 {
              font-size: 16px;
              line-height: 1.7;
              margin: 0;
            }

            .description-section2 {
              margin-top: 80px;
              margin-left: 0;
              flex-direction: column;
              gap: 15px;
              width: 100%;
            }

            .image-flow {
              width: 100%;
              gap: 8px;
            }

            .image-flow :global(img) {
              width: 40%;
              max-width: 200px;
              height: auto;
            }

            .arrow {
              font-size: 18px;
            }

            .side-description2 {
              width: 100%;
              max-width: 480px;
            }

            .sd-text2 {
              font-size: 16px;
              line-height: 1.7;
              margin: 0;
            }

            .hospital-link {
              margin-top: 8px;
              font-size: 14px;
            }

            .user-description-section {
              margin-top: 80px;
              flex-direction: column;
              align-items: center;
              gap: 20px;
              padding: 0 16px;
            }

            .user-box {
              width: 100%;
              max-width: 400px;
              box-sizing: border-box;
              padding: 18px;
            }

            .user-box h3 {
              font-size: 17px;
              margin-bottom: 10px;
            }

            .user-box p {
              font-size: 13px;
              line-height: 1.6;
            }

            .btn {
              font-size: 13px;
              padding: 8px 14px;
            }
          }


          @media (max-width: 600px) {
            .sample-content {
              flex-direction: column;
            }

            .sample-image-wrapper {
              width: 100%;
            }

            .sample-image {
              width: 100%;
              height: auto;
            }

            .sample-info-block {
              width: 100%;
            }

            .info {
              align-items: flex-start;
            }

            .sample-name {
              font-size: 16px;
            }

            .sd-text1,
            .sd-text2 {
              font-size: 15px;
              line-height: 1.7;
            }

            .image-flow {
              gap: 5px;
            }

            .image-flow :global(img) {
              width: 40%;
              max-width: 180px;
            }

            .arrow {
              font-size: 16px;
            }

            .user-description-section {
              margin-top: 70px;
            }

            .user-box {
              max-width: 100%;
            }
          }

        `}</style>

      </main>

      <Footer />
    </>
  );
};

export default AboutPage;