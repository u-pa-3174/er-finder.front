import React, { useState } from "react";
import Image from 'next/image';
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signInApi } from "../lib/api";
import { useAuth } from "../context/AuthContext";

＃loginschema変数に、各フォームごと（キーごと）に、データのルールをまとめて定義してる（フォームごとにオブジェクト形式でルールブックを作ってるかんじ）z.object({...})は、「オブジェクト形式でデータを検証するルール」という意味。
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("メールアドレスの形式が正しくありません"),
  password: z
    .string()
    .min(1, "パスワードを入力してください"),
});

＃typeof 〜は「〜という変数の型情報を取得する」という意味です。
＃z.infer<...>はその型情報を受け取って、対応するTypeScriptの型に変換します。
type LoginFormValues = z.infer<typeof loginSchema>;

const Login = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

＃useformはログインページ同様。
＃revolverは、react-hook-form側が用意してる「外部のバリデーションライブラリと連携するための差し込み口」の名前。
＃zodResolver(loginSchema)の、zodschemaは、zodルールブックを引数で渡すと、zodのルールをreact-hook-formが理解できる形に変換してくれる
＃フックフォームにルールブックをresolverとして渡すと、フォーム送信のたびに、react-hook-formが自動でこのルールと入力内容を照らし合わせてチェックしてくれます。
条件に違反していたら、指定したメッセージがerrors.email.messageやerrors.password.messageに自動で入る、という仕組みです。
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema), // zodのルールをreact-hook-formに接続
  });

  const onSubmit = async (data: LoginFormValues) => {
    setServerError("");
    setLoading(true);

    try {
      const response = await signInApi({
        email: data.email,
        password: data.password,
      });

      const uid = response.headers["uid"];
      const client = response.headers["client"];
      const accessToken = response.headers["access-token"];

      Cookies.set("uid", uid);
      Cookies.set("client", client);
      Cookies.set("access-token", accessToken);

      const user = await login(uid, client, accessToken);

      if (user?.hospital_id) {
        router.push(`/${user.hospital_id}/edit`);
      } else {
        router.push("/hospitals");
      }
    } catch (error: any) {
      Cookies.remove("uid");
      Cookies.remove("client");
      Cookies.remove("access-token");

      if (!error.response) {
        setServerError("通信エラーが発生しました。ネットワーク状況を確認してください。");
        return;
      }

      setServerError("メールアドレスまたはパスワードが正しくありません");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <div className="logo">
          <Image src="/ロゴ.jpg" alt="er-finder ロゴ" width={170} height={40} priority />
        </div>
        <h1>ログイン</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group">
            <label htmlFor="email">メールアドレス</label>
            <input
              type="email"
              id="email"
              placeholder="example@mail.com"
              autoComplete="email"
              autoFocus
              {...register("email")}
            />
            {errors.email && <p className="error">{errors.email.message}</p>}
          </div>

          <div className="input-group">
            <label htmlFor="password">パスワード</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="パスワードを入力"
              autoComplete="current-password"
              {...register("password")}
            />
            <label className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              パスワードを表示
            </label>
            {errors.password && <p className="error">{errors.password.message}</p>}
          </div>

          {serverError && <p className="error">{serverError}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "認証中…" : "ログイン"}
          </button>
        </form>

        <div className="forgot-password">
          <p>パスワードをお忘れの方はこちら</p>
        </div>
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
          margin-top: -15px;
          margin-bottom: 30px;
        }

        h1 {
          font-size: 22px;
          font-weight: 500;
          color: #111;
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
        input[type="text"] {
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
          background-color: #27dd5a;
          color: #fff;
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

        .forgot-password {
          font-size: 13px;
          color: #111;
          text-decoration: underline;
          margin-top: 15px;
        }

        .error {
          margin-top: 6px;
          color: #c3002f;
          font-size: 14px;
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