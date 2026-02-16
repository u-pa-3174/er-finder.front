import Link from 'next/link';

const Sidebar = () => {
  return (
    <aside className="w-64 p-5 bg-gray-100">
      <h2 className="text-xl font-bold mb-4">メニュー</h2>
      <ul className="space-y-4">
        <li>
          <Link href="/" className="text-blue-500 hover:underline">
            ホーム
          </Link>
        </li>
        <li>
          <Link href="/new" className="text-blue-500 hover:underline">
            新規登録
          </Link>
        </li>
        <li>
          <Link href="/login" className="text-blue-500 hover:underline">
            ログイン
          </Link>
        </li>
        <li>
          <Link href="/contact" className="text-blue-500 hover:underline">
            お問い合わせ
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
