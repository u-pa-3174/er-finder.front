import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import Cookies from "js-cookie";

const Login = () => {
  const router = useRouter();
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const uid = Cookies.get("uid");
    const client = Cookies.get("client");
    const accessToken = Cookies.get("access-token");

    setIsLoggedIn(!!(uid && client && accessToken));
  }, []);

  const handleLoginSubmit = async (event) => {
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

      router.push("/home");
    } catch (error) {
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      setIsError(true);
      setErrorMessage(error.response?.data?.errors[0] || "ログインエラーが発生しました");
    }
  };

  const handleSignUpSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      const response = await axios.post("http://localhost:3000/api/v1/auth", {
        email: formData.get("email"),
        password: formData.get("password"),
      });

      Cookies.set("uid", response.headers["uid"]);
      Cookies.set("client", response.headers["client"]);
      Cookies.set("access-token", response.headers["access-token"]);

      router.push("/home");
    } catch (error) {
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      setIsError(true);
      setErrorMessage(error.response?.data?.errors[0] || "サインインエラーが発生しました");
    }
  };

  const handleSignOut = async () => {
    try {
      await axios.delete("http://localhost:3000/api/v1/auth/sign_out", {
        headers: {
          "access-token": Cookies.get("access-token") || "",
          client: Cookies.get("client") || "",
          uid: Cookies.get("uid") || "",
        },
      });

      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      setIsLoggedIn(false);
      router.push("/login");
    } catch (error) {
      console.error("ログアウトに失敗しました", error);
      setIsError(true);
      setErrorMessage("ログアウトに失敗しました");
    }
  };

  const handleDeleteAccount = async () => {
    const confirmDelete = confirm("本当に退会しますか？この操作は取り消せません。");
    if (!confirmDelete) return;

    try {
      await axios.delete("http://localhost:3000/api/v1/auth", {
        headers: {
          "access-token": Cookies.get("access-token") || "",
          client: Cookies.get("client") || "",
          uid: Cookies.get("uid") || "",
        },
      });

      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      alert("退会が完了しました。");
      setIsLoggedIn(false);
      router.push("/login");
    } catch (error) {
      console.error("退会に失敗しました", error);
      setIsError(true);
      setErrorMessage("退会に失敗しました");
    }
  };

  return (
    <div>
      <h1>ログイン</h1>
      <form onSubmit={handleLoginSubmit}>
        <div>
          <label htmlFor="email">メールアドレス</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            autoFocus
          />
        </div>
        <div>
          <label htmlFor="password">パスワード</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="current-password"
          />
        </div>
        <button type="submit">ログイン</button>
      </form>

      <h1>サインイン</h1>
      <form onSubmit={handleSignUpSubmit}>
        <div>
          <label htmlFor="email">メールアドレス</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="password">パスワード</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="new-password"
          />
        </div>
        <button type="submit">サインイン</button>
      </form>

      {isLoggedIn && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button onClick={handleSignOut}>ログアウト</button>
          <button
            onClick={handleDeleteAccount}
            style={{
              marginTop: "10px",
              backgroundColor: "red",
              color: "#fff",
              padding: "10px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            退会する
          </button>
        </div>
      )}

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

export default Login;
