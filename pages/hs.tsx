import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { signUpApi } from "../lib/api";

const SignUp = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", hospital_id: "" });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    hospital_id?: string;
  }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignUpSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setLoading(true);

    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      hospital_id?: string;
    } = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "正しいメールアドレスを入力してください";
    }

    if (form.password.length < 6) {
      newErrors.password = "6文字以上で入力してください";
    } else if (!/[a-zA-Z]/.test(form.password) || !/[0-9]/.test(form.password)) {
      newErrors.password = "英字と数字を両方含めてください";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      const response = await signUpApi({
        name: form.name,
        email: form.email,
        password: form.password,
        hospital_id: Number(form.hospital_id),
      });

      Cookies.set("uid", response.headers["uid"], { secure: true });
      Cookies.set("client", response.headers["client"], { secure: true });
      Cookies.set("access-token", response.headers["access-token"], { secure: true });

      router.push("/hospitals");
    } catch (error: any) {
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      if (!error.response) {
        setErrors({ email: "通信エラーが発生しました。ネットワーク状況を確認してください。" });
        setLoading(false);
        return;
      }

      const rawErrors = error.response?.data?.errors;

      if (rawErrors) {
        setErrors({
          name: rawErrors.name?.[0],
          email: rawErrors.email?.[0],
          password: rawErrors.password?.[0],
          hospital_id: rawErrors.hospital_id?.[0],
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <div className="logo">
          <Image src="/ロゴ.jpg" alt="er-finder ロゴ" width={170} height={40} />
        </div>

        <h1>サインアップ</h1>

        <form onSubmit={handleSignUpSubmit}>
          <div className="input-group">
            <label htmlFor="name">名前</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="input-group">
            <label htmlFor="email">メールアドレス</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div className="input-group">
            <label htmlFor="password">パスワード</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
            />
            <p className="hint">※6文字以上・英字と数字を含めて入力してください</p>
            <label className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              パスワードを表示
            </label>
            {errors.password && <p className="error">{errors.password}</p>}
          </div>

          <div className="input-group">
            <label htmlFor="hospital_id">病院ID</label>
            <input type="number" name="hospital_id" value={form.hospital_id} onChange={handleChange} />
            {errors.hospital_id && <p className="error">{errors.hospital_id}</p>}
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "登録中…" : "登録する"}
          </button>
        </form>
      </div>

      <style jsx>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: #f6f6f6;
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
          margin-bottom: 20px;
        }
        h1 {
          margin-bottom: 30px;
        }
        .input-group {
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
        }
        label {
          font-size: 14px;
          color: #333;
          margin-bottom: 6px;
        }
        input[type="text"],
        input[type="email"],
        input[type="password"],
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
          gap: 6px;
        }
        button {
          width: 100%;
          padding: 12px;
          background: #27dd5a;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 15px;
          cursor: pointer;
          font-weight: 500;
          margin-top: 20px;
        }
        button:hover {
          background-color: #04770e;
        }
        button:disabled {
          background-color: #aaa;
          cursor: not-allowed;
        }
        .error {
          color: #c3002f;
          font-size: 13px;
          margin-top: 5px;
        }
        .hint {
          font-size: 12px;
          color: #666;
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
};

export default SignUp;