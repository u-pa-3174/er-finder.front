import React, { useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import Cookies from "js-cookie";

const SignUp = () => {
  const router = useRouter();
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSignUpSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");
    const passwordConfirmation = formData.get("password_confirmation");

    // パスワード一致チェック
    if (password !== passwordConfirmation) {
      setIsError(true);
      setErrorMessage("パスワードが一致しません");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/v1/auth", {
        email,
        password,
        password_confirmation: passwordConfirmation, // backendがDeviseTokenAuthの場合必須
      });

      // Cookieにトークンをセット
      Cookies.set("uid", response.headers["uid"]);
      Cookies.set("client", response.headers["client"]);
      Cookies.set("access-token", response.headers["access-token"]);

      router.push("/home");
    } catch (error) {
      // Cookieからトークンを削除
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      setIsError(true);
      setErrorMessage(error.response?.data?.errors[0] || "サインアップエラーが発生しました");
    }
  };

  return (
    <div>
      <h1>サインアップ</h1>
      <form onSubmit={handleSignUpSubmit}>
        <div>
          <label htmlFor="email">メールアドレス</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label htmlFor="password">パスワード</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="new-password"
            required
          />
        </div>
        <div>
          <label htmlFor="password_confirmation">パスワード（確認）</label>
          <input
            type="password"
            id="password_confirmation"
            name="password_confirmation"
            autoComplete="new-password"
            required
          />
        </div>
        <button type="submit">サインアップ</button>
      </form>

      {isError && (
        <div className="error-message">
          {errorMessage}
        </div>
      )}

      <style jsx>{`
        div {
          max-width: 400px;
          margin: 0 auto;
          padding: 20px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        h1 {
          text-align: center;
        }
        label {
          display: block;
          margin-bottom: 6px;
        }
        input {
          width: 100%;
          padding: 8px;
          margin-bottom: 12px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        button {
          display: block;
          width: 100%;
          padding: 10px;
          background-color: #007bff;
          color: #fff;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        .error-message {
          color: red;
          text-align: center;
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
};

export default SignUp;
