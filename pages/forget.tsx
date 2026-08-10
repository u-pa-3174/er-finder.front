import { useState, FormEvent } from "react";
import { forgotPasswordApi } from "../lib/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await forgotPasswordApi({
        email,
        redirect_url: "http://localhost:9000/reset",
      });

      setMessage("パスワードリセット用のメールを送信しました。");
    } catch (error: any) {
      console.error(error.response?.data);
      setMessage("送信に失敗しました。メールアドレスを確認してください。");
    }
  };

  return (
    <div>
      <h1>パスワードをお忘れですか？</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">送信</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default ForgotPassword;