import Image from 'next/image';

interface Props {
  title: string;
  children: React.ReactNode;
  errorMessage?: string;
}

const AuthFormLayout: React.FC<Props> = ({ title, children, errorMessage }) => {
  return (
    <div className="container">
      <div className="login-box">
        <div className="logo">
          <Image
            src="/ロゴ.jpg"
            alt="er-finder ロゴ"
            width={170}
            height={40}
            priority
          />
        </div>
        <h1>{title}</h1>
        {children}
        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </div>

      <style jsx>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: #f6f6f6;
          padding-bottom: 50px;
        }

        .login-box {
          background: #fff;
          width: 100%;
          max-width: 650px;
          padding: 48px 40px;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
          border-top: 4px solid #00c372;
        }

        .logo {
          text-align: center;
          margin-bottom: 30px;
        }

        h1 {
          font-size: 22px;
          font-weight: 500;
          margin-bottom: 30px;
        }

        .input-group {
          margin-bottom: 25px;
          display: flex;
          flex-direction: column;
        }

        label {
          font-size: 14px;
          color: #333;
          margin-bottom: 6px;
        }

        input[type="email"],
        input[type="password"],
        input[type="text"],
        input[type="number"] {
          padding: 12px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 15px;
          background-color: #fafafa;
        }

        input:focus {
          border-color: #00c368;
          background-color: #fff;
          box-shadow: 0 0 0 2px rgba(0, 195, 104, 0.15);
          outline: none;
        }

        .show-password {
          margin-top: 8px;
          font-size: 13px;
          color: #555;
          display: flex;
          align-items: center;
        }

        .show-password input {
          margin-right: 6px;
        }

        button[type="submit"] {
          width: 100%;
          padding: 12px;
          background-color: #27dd5a;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 15px;
          cursor: pointer;
          font-weight: 500;
          margin-top: 20px;
        }

        button[type="submit"]:hover {
          background-color: #04770e;
        }

        .error-message {
          margin-top: 18px;
          color: #c3002f;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
};

export default AuthFormLayout;