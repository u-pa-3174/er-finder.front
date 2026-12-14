import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { forgotPasswordApi } from "../lib/api";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("正しいメールアドレスを入力してください"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = () => {
  const [message, setMessage] = useState<string>("");
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    try {
      await forgotPasswordApi({
        email: data.email,
        redirect_url: `${process.env.NEXT_PUBLIC_FRONT_URL}/reset`,
      });

      setMessage("パスワードリセット用のメールを送信しました。");
      setIsError(false);
    } catch (error: any) {
      setMessage("送信に失敗しました。メールアドレスを確認してください。");
      setIsError(true);
    }
  };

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

        <h1>パスワードをお忘れですか？</h1>

        <p className="description">
          ご登録のメールアドレスを入力してください。パスワード再設定用のリンクをお送りします。
        </p>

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

            {errors.email && (
              <p className="error">
                {errors.email.message}
              </p>
            )}
          </div>

          <button type="submit">
            送信する
          </button>

        </form>

        {message && (
          <p className={isError ? "error" : "success-message"}>
            {message}
          </p>
        )}

      </div>

      <style jsx>{`

        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: #f6f6f6;
          padding: 40px 20px 50px;
          box-sizing: border-box;
        }

        .login-box {
          background: #fff;
          width: 100%;
          max-width: 650px;
          padding: 48px 40px;
          box-sizing: border-box;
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
          margin-bottom: 12px;
        }

        .description {
          font-size: 13px;
          color: #666;
          margin-bottom: 30px;
          line-height: 1.6;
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

        input[type="email"] {
          width: 100%;
          box-sizing: border-box;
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

        .success-message {
          margin-top: 16px;
          color: #2c7be5;
          font-size: 14px;
        }

        .error {
          margin-top: 6px;
          color: #c3002f;
          font-size: 14px;
        }

        @media (max-width: 480px) {

          .container {
            padding: 32px 16px 40px;
          }

          .login-box {
            padding: 32px 20px;
          }

          .logo {
            margin-bottom: 24px;
          }

          h1 {
            font-size: 19px;
          }

          .description {
            font-size: 13px;
            margin-top: 30px;
            margin-bottom: 24px;
          }

          input[type="email"] {
            padding: 11px 10px;
            font-size: 16px;
          }

          button {
            padding: 12px;
          }
        }

      `}</style>
    </div>
  );
};

export default ForgotPassword;