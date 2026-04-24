import '../styles/layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">
          <span className="title-emoji">🐱</span>
          댄싱 냥이
          <span className="title-emoji">🎵</span>
        </h1>
        <p className="subtitle">고양이와 함께 춤을!</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>made with ❤️ and 🐱</p>
      </footer>
    </div>
  );
}
