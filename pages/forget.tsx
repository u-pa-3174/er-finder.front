import { useState, FormEvent } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/v1/auth/password", {
        email,
        redirect_url: "http://localhost:9000/reset", // ← メールリンク先
      });
      setMessage("パスワードリセット用のメールを送信しました。");
    } catch (error: any) {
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
