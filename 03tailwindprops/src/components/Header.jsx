function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Tailwind props home">
        <span className="brand-mark">TP</span>
        <span className="brand-copy">
          <strong>Tailwind Props</strong>
          <small>React component practice</small>
        </span>
      </a>

      <nav className="site-nav" aria-label="Primary">
        <a href="#features">Features</a>
        <a href="#footer">Footer</a>
      </nav>

      <a className="btn btn-secondary header-cta" href="#features">
        View cards
      </a>
    </header>
  );
}

export default Header;
