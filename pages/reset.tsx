import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';

const ResetPassword = () => {
  const router = useRouter();
  const { token, uid, client } = router.query;
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(
        'http://localhost:3000/api/v1/auth/password',
        {
          password,
          password_confirmation: passwordConfirmation,
        },
        {
          headers: {
            'access-token': token as string,
            client: client as string,
            uid: uid as string,
          },
        }
      );
      setMessage('パスワードを変更しました。ログインページへ移動します。');
      setIsError(false);
      setTimeout(() => router.push('/login'), 2000);
    } catch (error) {
      setMessage('パスワードの変更に失敗しました。もう一度お試しください。');
      setIsError(true);
    }
  };

  return (
    <div className="container">
      <div className="box">
        <div className="logo">ER-Finder</div>
        <h1>パスワード再設定</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="password">新しいパスワード</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="新しいパスワードを入力"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="passwordConfirmation">パスワード（確認）</label>
            <input
              type="password"
              id="passwordConfirmation"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              placeholder="もう一度入力してください"
              required
            />
          </div>
          <button type="submit">パスワードを変更する</button>
        </form>

        {message && (
          <p className={isError ? 'error-message' : 'success-message'}>{message}</p>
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
          margin-bottom: 24px;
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
          margin-top: 16px;
          color: #c3002f;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
};

export default ResetPassword;