import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import Cookies from "js-cookie";

const SignupForm = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [serverError, setServerError] = useState("");

  const isPasswordMatch = password && password === passwordConfirmation;
  const isFormValid = email.trim() !== "" && password !== "" && isPasswordMatch;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    // 簡易メール形式チェック
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setServerError("正しいメールアドレスの形式ではありません");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/v1/auth", {
        email,
        password,
      });

      // API成功時にトークンセット
      const headers = response.headers;
      Cookies.set("uid", headers["uid"]);
      Cookies.set("client", headers["client"]);
      Cookies.set("access-token", headers["access-token"]);

      router.push("/home");
    } catch (error) {
      const msg =
        error.response?.data?.errors?.[0] ||
        "このメールアドレスは既に登録されています";
      setServerError(msg);
    }
  };

  return (
    <div className="signup-container">
      <h1>サインアップ</h1>
      <form onSubmit={handleSubmit}>
        {/* メール */}
        <div className="form-group">
          <label htmlFor="email">メールアドレス</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
          />
        </div>

        {/* パスワード */}
        <div className="form-group relative">
          <label htmlFor="password">パスワード</label>
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="パスワード"
          />
          <span
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
          </span>
        </div>

        {/* パスワード確認 */}
        <div className="form-group relative">
          <label htmlFor="passwordConfirmation">パスワード確認</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            id="passwordConfirmation"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            placeholder="もう一度入力"
          />
          <span
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
          </span>
          {passwordConfirmation && !isPasswordMatch && (
            <div className="error-message">パスワードが一致していません</div>
          )}
        </div>

        {/* サーバーエラー */}
        {serverError && <div className="error-message">{serverError}</div>}

        {/* 登録ボタン */}
        <button
          type="submit"
          disabled={!isFormValid}
          className={isFormValid ? "active-button" : "disabled-button"}
        >
          登録
        </button>
      </form>

      <style jsx>{`
        .signup-container {
          max-width: 400px;
          margin: 40px auto;
          padding: 20px;
          border: 1px solid #ccc;
          border-radius: 8px;
        }
        h1 {
          text-align: center;
          margin-bottom: 20px;
        }
        .form-group {
          margin-bottom: 16px;
        }
        label {
          display: block;
          margin-bottom: 6px;
          font-weight: 500;
        }
        input {
          width: 100%;
          padding: 8px 36px 8px 8px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        .relative {
          position: relative;
        }
        .password-toggle {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #555;
        }
        .error-message {
          color: red;
          font-size: 0.875rem;
          margin-top: 4px;
        }
        button {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 4px;
          color: white;
          font-weight: 500;
          transition: background-color 0.2s;
        }
        .active-button {
          background-color: #28a745;
          cursor: pointer;
        }
        .active-button:hover {
          background-color: #218838;
        }
        .disabled-button {
          background-color: #ccc;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default SignupForm;
