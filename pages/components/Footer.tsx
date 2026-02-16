// components/Footer.tsx
const Footer = () => {
    return (
      <footer className="footer">
        <div className="footer-inner">
          <p>© 2025 Doctors Finder</p>
          <nav>
            <a href="/terms">利用規約</a> | <a href="/privacy">プライバシーポリシー</a> | <a href="/contact">お問い合わせ</a>
          </nav>
        </div>
  
        <style jsx>{`
          .footer {
            background-color: #f5f5f5;
            padding: 20px;
            text-align: center;
            margin-top: 40px;
          }
  
          .footer-inner {
            max-width: 960px;
            margin: 0 auto;
          }
  
          nav a {
            color: #333;
            text-decoration: none;
            margin: 0 8px;
          }
  
          nav a:hover {
            text-decoration: underline;
          }
        `}</style>
      </footer>
    );
  };
  
  export default Footer;
  