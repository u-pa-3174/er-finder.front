import { useState, FormEvent } from "react";
import { useRouter } from "next/router";
import axios from "axios";

const ResetPassword = () => {
  const router = useRouter();
  const { reset_password_token } = router.query;

  const [password, setPassword] = useState<string>("");
  const [passwordConfirmation, setPasswordConfirmation] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await axios.put("http://localhost:3000/api/v1/auth/password", {
        password,
        password_confirmation: passwordConfirmation,
        reset_password_token,
      });
      setMessage("パスワードを更新しました。ログインしてください。");
    } catch (error: any) {
      setMessage("更新に失敗しました。リンクが古いか無効です。");
    }
  };

  return (
    <div>
      <h1>パスワード再設定</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="新しいパスワード"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="パスワード確認"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
        />
        <button type="submit">更新する</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default ResetPassword;
