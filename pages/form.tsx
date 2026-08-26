"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const registerSchema = z.object({
  hospital_name: z.string().min(1, "病院名を入力してください"),
  location: z.string().min(1, "所在地を入力してください"),
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("正しいメールアドレスを入力してください"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("hospital_name", data.hospital_name);
    formData.append("location", data.location);
    formData.append("email", data.email);

    try {
      await fetch("https://getform.io/f/bgdjgzla", {
        method: "POST",
        body: formData,
      });

      window.location.href = "http://localhost:9000/thanks";
    } catch (error) {
      console.error("送信に失敗しました:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="intro-section">
        <h2>救急搬送の受け入れ情報の掲載を希望される病院様へ</h2>

        <p className="intro-lead">
          以下の流れでご登録いただけます。
        </p>

        <ol className="steps">
          <li>
            <span className="step-number">Step 1</span>
            仮登録フォームの各項目をご入力のうえ送信してください
          </li>

          <li>
            <span className="step-number">Step 2</span>
            なりすまし防止のため、ご入力いただいた情報をもとに、担当者よりご本人確認のご連絡をいたします
          </li>

          <li>
            <span className="step-number">Step 3</span>
            本人確認が完了次第、アカウントを発行いたします。パスワード設定用のメールをお送りしますので、そちらからパスワードをご設定ください
          </li>
        </ol>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="register-form">
        <h3 className="form-title">病院仮登録フォーム</h3>

        <label>
          病院名 *
          <input
            type="text"
            {...register("hospital_name")}
          />

          {errors.hospital_name && (
            <p className="error">
              {errors.hospital_name.message}
            </p>
          )}
        </label>

        <label>
          所在地（市区町村） *
          <input
            type="text"
            placeholder="例：福島市〇〇町"
            {...register("location")}
          />

          {errors.location && (
            <p className="error">
              {errors.location.message}
            </p>
          )}
        </label>

        <label>
          登録用メールアドレス *
          <input
            type="email"
            {...register("email")}
          />

          {errors.email && (
            <p className="error">
              {errors.email.message}
            </p>
          )}
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "送信中…" : "送信する"}
        </button>
      </form>

      <style jsx>{`
        .page {
          background-color: #f6f6f6;
          padding: 60px 20px;
        }

        .intro-section {
          max-width: 480px;
          margin: 0 auto 40px;
          text-align: center;
        }

        .intro-section h2 {
          font-size: 18px;
          color: #111;
          margin-bottom: 8px;
          line-height: 1.5;
        }

        .intro-lead {
          font-size: 13px;
          color: #666;
          margin-bottom: 20px;
        }

        .steps {
          list-style: none;
          padding: 0;
          margin: 0;
          text-align: left;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .steps li {
          display: flex;
          gap: 12px;
          padding: 16px 20px;
          border-bottom: 1px dashed #ccc;
          font-size: 14px;
          color: #333;
          line-height: 1.7;
        }

        .steps li:last-child {
          border-bottom: none;
        }

        .step-number {
          flex-shrink: 0;
          font-weight: bold;
          color: #2c7be5;
        }

        .register-form {
          background: #fff;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          padding: 40px;
          border-radius: 8px;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
          border-top: 4px solid #2c7be5;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-title {
          font-size: 18px;
          font-weight: 500;
          color: #111;
          text-align: center;
          margin: 0 0 4px 0;
        }

        label {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 14px;
          color: #333;
        }

        input {
          padding: 12px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 15px;
          background-color: #fafafa;
        }

        input:focus {
          border-color: #2c7be5;
          background-color: #fff;
          box-shadow: 0 0 0 2px rgba(44, 123, 229, 0.15);
          outline: none;
        }

        button {
          padding: 12px;
          background-color: #2c7be5;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 15px;
          cursor: pointer;
          font-weight: 500;
          margin-top: 8px;
        }

        button:hover {
          background-color: #1a56db;
        }

        button:disabled {
          background-color: #aaa;
          cursor: not-allowed;
        }

        .error {
          color: #c3002f;
          font-size: 13px;
          margin: 0;
        }

        @media (max-width: 600px) {
          .page {
            padding: 32px 16px;
          }

          .intro-section {
            margin-bottom: 28px;
          }

          .intro-section h2 {
            font-size: 16px;
          }

          .intro-lead {
            font-size: 12px;
          }

          .steps li {
            padding: 14px 16px;
            font-size: 13px;
            gap: 10px;
          }

          .register-form {
            padding: 28px 20px;
            gap: 16px;
          }

          .form-title {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}