// pages/reset-password.tsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';

const ResetPassword: React.FC = () => {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // URLからトークン情報を取り出す
  const { token, uid, client } = router.query;

  const handleSubmit = async () => {
    if (password !== passwordConfirmation) {
      setError('パスワードが一致しません。');
      return;
    }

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
            uid: uid as string,
            client: client as string,
          },
        }
      );
      setMessage('パスワードを変更しました。');
      setError('');
      // ログインページに飛ばす
      setTimeout(() => router.push('/login'), 2000);
    } catch (e) {
      setError('パスワードの変更に失敗しました。');
    }
  };

  return (
    
    <div>
      <h2>パスワード再設定</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input
        type="password"
        placeholder="新しいパスワード"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="パスワード確認"
        value={passwordConfirmation}
        onChange={(e) => setPasswordConfirmation(e.target.value)}
      />
      <button onClick={handleSubmit}>変更する</button>
    </div>
  );
};

export default ResetPassword;