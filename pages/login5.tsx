import React, { useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import Cookies from "js-cookie";

interface LoginUser {
  id: number;
  email: string;
  hospital_id: number | null;
}

const Login = () => {
  const router = useRouter();
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLoginSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      const response = await axios.post("http://localhost:3000/api/v1/auth/sign_in", {
        email: formData.get("email"),
        password: formData.get("password"),
      });

      Cookies.set("uid", response.headers["uid"]);
      Cookies.set("client", response.headers["client"]);
      Cookies.set("access-token", response.headers["access-token"]);

      const userResponse = await axios.get<LoginUser>("http://localhost:3000/api/v1/login_user", {
        headers: {
          "uid": response.headers["uid"],
          "client": response.headers["client"],
          "access-token": response.headers["access-token"],
        },
      });

      const user = userResponse.data;
      if (user.hospital_id) router.push(`/${user.hospital_id}/edit`);
      else router.push("/hospitals");
    } catch (error: any) {
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");
      setIsError(true);
      setErrorMessage(error.response?.data?.errors[0] || "ログインエラーが発生しました");
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <div className="logo">ER-Finder</div>
        <h1>ログイン</h1>

        <form onSubmit={handleLoginSubmit}>
          <div className="input-group">
            <label htmlFor="email">メールアドレス</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="example@mail.com"
              autoComplete="email"
              autoFocus
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">パスワード</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="パスワードを入力"
              autoComplete="current-password"
              required
            />
            <label className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              パスワードを表示
            </label>
          </div>

          <button type="submit">ログイン</button>
        </form>

        <div className="forgot-password">
          <p>パスワードをお忘れの方はこちら</p>
        </div>

        {isError && <div className="error-message">{errorMessage}</div>}
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap");

        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: #f6f6f6;
          font-family: "Noto Sans JP", sans-serif;
          padding-bottom: 50px;
        }

        .login-box {
          background: #fff;
          width: 100%;
          max-width: 420px;
          padding: 48px 40px;
          border-radius: 8px;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
          border-top: 4px solid #c3002f;
        }

        .logo {
          font-size: 22px;
          font-weight: 700;
          color: #c3002f;
          text-align: left;
          margin-top: -15px;
          margin-bottom: 30px;
          letter-spacing: 0.5px;
        }

        h1 {
          font-size: 22px;
          font-weight: 500;
          color: #111;
          margin-bottom: 30px;
          text-align: left;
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
        input[type="text"] {
          padding: 12px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 15px;
          transition: all 0.3s;
          background-color: #fafafa;
        }

        input:focus {
          border-color: #c3002f;
          background-color: #fff;
          box-shadow: 0 0 0 2px rgba(195, 0, 47, 0.15);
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
          accent-color: #c3002f;
        }

        button {
          width: 100%;
          padding: 12px;
          background-color: #c3002f;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 15px;
          cursor: pointer;
          font-weight: 500;
          transition: background-color 0.2s, transform 0.1s;
          letter-spacing: 0.3px;
          margin-top: 20px;
        }

        button:hover {
          background-color: #a00025;
        }

        .forgot-password {
          margin-top: 20px;
          text-align: left;
        }

        .forgot-password {
          font-size: 13px;
          color: #111;
          text-decoration: underline;
          margin-top: -5px;
          margin-bottom: 40px;
        }

        .error-message {
          margin-top: 18px;
          color: #c3002f;
          font-size: 14px;
          text-align: left;
        }

        @media (max-width: 480px) {
          .login-box {
            padding: 32px 24px;
          }
          h1 {
            font-size: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
