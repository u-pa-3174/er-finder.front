import { useState } from "react";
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
      setMessage(
        "送信に失敗しました。メールアドレスを確認してください。"
      );
      setIsError(true);
    }
  };

  return (
    <div className="container">
      <div className="box">

        <div className="logo">
          ER-Finder
        </div>

        <h1>
          パスワードをお忘れですか？
        </h1>

        <p className="description">
          ご登録のメールアドレスを入力してください。パスワード再設定用のリンクをお送りします。
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="input-group">
            <label htmlFor="email">
              メールアドレス
            </label>

            <input
              type="email"
              id="email"
              placeholder="example@mail.com"
              autoComplete="email"
              autoFocus
              {...register("email")}
            />

            {errors.email && (
              <p className="error-message">
                {errors.email.message}
              </p>
            )}
          </div>

          <button type="submit">
            送信する
          </button>

        </form>

        {message && (
          <p
            className={
              isError
                ? "error-message"
                : "success-message"
            }
          >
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
        }

        .box {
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
          margin-bottom: 30px;
        }

        h1 {
          font-size: 20px;
          font-weight: 500;
          color: #111;
          margin-bottom: 12px;
        }

        .description {
          font-size: 13px;
          color: #666;
          margin-bottom: 24px;
          line-height: 1.6;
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
          border-color: #c3002f;
          outline: none;
          box-shadow: 0 0 0 2px rgba(195, 0, 47, 0.15);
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
          margin-top: 8px;
        }

        button:hover {
          background-color: #a00025;
        }

        .success-message {
          margin-top: 16px;
          color: #2c7be5;
          font-size: 14px;
        }

        .error-message {
          margin-top: 6px;
          color: #c3002f;
          font-size: 14px;
        }

        @media (max-width: 480px) {
          .box {
            padding: 32px 24px;
          }

          h1 {
            font-size: 18px;
          }
        }
      `}</style>
    </div>
  );
};

export default ForgotPassword;