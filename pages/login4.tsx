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
          <a href="/forgot-password">パスワードをお忘れの方はこちら</a>
        </div>

        {isError && <div className="error-message">{errorMessage}</div>}
      </div>

      <style jsx>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: #fff;
        }

        .login-box {
          width: 100%;
          max-width: 400px;
          padding: 40px 30px;
          border: 1px solid #e0e0e0;
          border-radius: 6px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          background-color: #fff;
        }

        h1 {
          font-size: 26px;
          font-weight: 500;
          color: #111;
          margin-bottom: 30px;
          text-align: left;
          font-family: "Helvetica Neue", "Noto Sans JP", sans-serif;
        }

        .input-group {
          margin-bottom: 25px;
          display: flex;
          flex-direction: column;
        }

        label {
          font-size: 14px;
          margin-bottom: 6px;
          color: #333;
        }

        input[type="email"],
        input[type="password"],
        input[type="text"] {
          padding: 12px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 15px;
          transition: border-color 0.3s;
          font-family: "Helvetica Neue", "Noto Sans JP", sans-serif;
        }

        input:focus {
          border-color: #111;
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
          margin-right: 5px;
        }

        button {
          width: 100%;
          padding: 12px;
          background-color: #111;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 15px;
          cursor: pointer;
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: opacity 0.3s, transform 0.1s;
        }

        button:hover {
          opacity: 0.85;
        }

        .forgot-password {
          margin-top: 18px;
          text-align: left;
        }

        .forgot-password a {
          font-size: 13px;
          color: #111;
          text-decoration: underline;
        }

        .error-message {
          margin-top: 15px;
          color: #d00;
          font-size: 14px;
          text-align: left;
        }

        @media (max-width: 480px) {
          .login-box {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
