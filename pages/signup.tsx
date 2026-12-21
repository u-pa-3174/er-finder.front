import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signUpApi } from "../lib/api";
import { useAuth } from "../context/AuthContext";

const signUpSchema = z.object({
  name: z.string().min(1, "名前を入力してください"),
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("正しいメールアドレスを入力してください"),
  password: z
    .string()
    .min(6, "6文字以上で入力してください")
    .regex(/[a-zA-Z]/, "英字と数字を両方含めてください")
    .regex(/[0-9]/, "英字と数字を両方含めてください"),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

const SignUp = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpFormValues) => {
    setServerError("");
    setLoading(true);

    try {
      const response = await signUpApi({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      const uid = response.headers["uid"];
      const client = response.headers["client"];
      const accessToken = response.headers["access-token"];

      Cookies.set("uid", uid, { secure: true });
      Cookies.set("client", client, { secure: true });
      Cookies.set("access-token", accessToken, { secure: true });

      const user = await login(uid, client, accessToken);

      if (!user) {
        setServerError("登録後のログインに失敗しました");
        return;
      }

      router.push("/hospitals");
    } catch (error: any) {
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      if (!error.response) {
        setServerError(
          "通信エラーが発生しました。ネットワーク状況を確認してください。"
        );
        return;
      }

      const rawErrors = error.response.data.errors;

      if (rawErrors) {
        if (rawErrors.name) {
          setError("name", { message: rawErrors.name[0] });
        }

        if (rawErrors.email) {
          setError("email", { message: rawErrors.email[0] });
        }

        if (rawErrors.password) {
          setError("password", { message: rawErrors.password[0] });
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <div className="logo">
          <Image
            src="/サービスロゴ.jpg"
            alt="er-finder ロゴ"
            width={170}
            height={40}
          />
        </div>

        <h1>サインアップ</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group">
            <label>名前</label>

            <input
              type="text"
              {...register("name")}
            />

            {errors.name && (
              <p className="error">{errors.name.message}</p>
            )}
          </div>

          <div className="input-group">
            <label>メールアドレス</label>

            <input
              type="email"
              {...register("email")}
            />

            {errors.email && (
              <p className="error">{errors.email.message}</p>
            )}
          </div>

          <div className="input-group">
            <label>パスワード</label>

            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
            />

            <p className="hint">
              ※6文字以上・英字と数字を含めて入力してください
            </p>

            <label className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              パスワードを表示
            </label>

            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </div>

          {serverError && (
            <p className="error">{serverError}</p>
          )}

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

        input {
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
