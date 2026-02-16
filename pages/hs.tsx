import React, { useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import Cookies from "js-cookie";

interface SignUpParams {
  name: string;
  email: string;
  password: string;
  hospital_id: number;
}

interface SignUpResponse {
  id: number;
  email: string;
  name: string;
  hospital_id: number;
}

const SignUp = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSignUpSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const data: SignUpParams = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      hospital_id: Number(formData.get("hospital_id")),
    };

    try {
      const response = await axios.post<SignUpResponse>(
        "http://localhost:3000/api/v1/auth",
        data
      );

      Cookies.set("uid", response.headers["uid"]);
      Cookies.set("client", response.headers["client"]);
      Cookies.set("access-token", response.headers["access-token"]);

      router.push("/home");
    } catch (error: any) {
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      const rawErrors = error.response?.data?.errors;
      const messages: string[] = [];

      if (Array.isArray(rawErrors)) messages.push(...rawErrors);
      else if (typeof rawErrors === "string") messages.push(rawErrors);
      else if (typeof rawErrors === "object" && rawErrors !== null) {
        Object.values(rawErrors).forEach((arr) => {
          if (Array.isArray(arr)) messages.push(...arr);
          else if (typeof arr === "string") messages.push(arr);
        });
      }

      const fieldErrors: { email?: string; password?: string } = {};
      messages.forEach((message) => {
        const text = String(message).toLowerCase();
        if (text.includes("email")) {
          fieldErrors.email = text.includes("taken")
            ? "このメールアドレスはすでに登録済みです"
            : "メールアドレスの形式が正しくありません";
        } else if (text.includes("password")) {
          fieldErrors.password = "パスワードは6文字以上で入力してください";
        }
      });

      setErrors(fieldErrors);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <div className="logo">ER-Finder</div>
        <h1>サインアップ</h1>

        <form onSubmit={handleSignUpSubmit}>
          <div className="input-group">
            <label htmlFor="name">名前</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="山田 太郎"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">メールアドレス</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="example@mail.com"
              autoComplete="email"
              required
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>

          <div className="input-group">
            <label htmlFor="password">パスワード</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="パスワードを入力"
              autoComplete="new-password"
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
            {errors.password && <p className="error-message">{errors.password}</p>}
          </div>

          <div className="input-group">
            <label htmlFor="hospital_id">病院ID</label>
            <input
              type="number"
              id="hospital_id"
              name="hospital_id"
              placeholder="例: 1"
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "登録中…" : "登録する"}
          </button>
        </form>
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
        input[type="text"],
        input[type="number"] {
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

        button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .error-message {
          margin-top: 6px;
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

export default SignUp;
