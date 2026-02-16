"use client";
import { useState } from "react";

export default function RegisterForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Getform に送信
    await fetch("https://getform.io/f/bgdjgzla", {
      method: "POST",
      body: data,
    });

    // ✅ ローカル開発環境の thanks ページへリダイレクト
    window.location.href = "http://localhost:9000/thanks";
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 max-w-md mx-auto p-6 bg-white rounded-xl shadow"
    >
      <h2 className="text-xl font-semibold text-center mb-2">病院仮登録フォーム</h2>

      <label>
        病院名 *
        <input type="text" name="hospital_name" required className="border p-2 rounded w-full" />
      </label>

      <label>
        電話番号 *
        <input type="tel" name="phone" required className="border p-2 rounded w-full" />
      </label>

      <label>
        登録用メールアドレス *
        <input type="email" name="email" required className="border p-2 rounded w-full" />
      </label>

      <label>
        パスワード *
        <input type="text" name="p" required className="border p-2 rounded w-full" />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        {isSubmitting ? "送信中..." : "送信する"}
      </button>
    </form>
  );
}
