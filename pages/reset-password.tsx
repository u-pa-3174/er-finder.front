import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { resetPasswordApi } from '../lib/api';

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, "6文字以上で入力してください")
      .regex(/[a-zA-Z]/, "英字と数字を両方含めてください")
      .regex(/[0-9]/, "英字と数字を両方含めてください"),
    passwordConfirmation: z
      .string()
      .min(1, "確認用パスワードを入力してください"),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "パスワードが一致しません",
    path: ["passwordConfirmation"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
  const router = useRouter();
  const { token, uid, client } = router.query;

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormValues) => {
    if (!token || !uid || !client) {
      setMessage(
        'リンクが無効です。もう一度パスワード再設定メールをご確認ください。'
      );
      setIsError(true);
      return;
    }

    try {
      await resetPasswordApi({
        password: data.password,
        password_confirmation: data.passwordConfirmation,
        token: token as string,
        uid: uid as string,
        client: client as string,
      });

      setMessage(
        'パスワードを変更しました。ログインページへ移動します。'
      );
      setIsError(false);

      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (error) {
      setMessage(
        'パスワードの変更に失敗しました。もう一度お試しください。'
      );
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

        <h1>パスワード再設定</h1>

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="input-group">
            <label htmlFor="password">
              新しいパスワード
            </label>

            <input
              type="password"
              id="password"
              placeholder="新しいパスワードを入力"
              {...register("password")}
            />

            {errors.password && (
              <p className="error">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="passwordConfirmation">
              パスワード（確認）
            </label>

            <input
              type="password"
              id="passwordConfirmation"
              placeholder="もう一度入力してください"
              {...register("passwordConfirmation")}
            />

            {errors.passwordConfirmation && (
              <p className="error">
                {errors.passwordConfirmation.message}
              </p>
            )}
          </div>

          <button type="submit">
            パスワードを変更する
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
          padding: 30px 16px;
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
          margin: 0 0 30px;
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

        input[type="password"] {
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
            padding: 20px 12px;
          }

          .login-box {
            padding: 32px 20px;
          }

          .logo {
            margin-bottom: 24px;
          }

          h1 {
            font-size: 20px;
            margin-bottom: 24px;
          }

        }

      `}</style>
    </div>
  );
};

export default ResetPassword;