import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand">
          <a href="/" aria-label="Home" className="brand-link">
            <span className="brand-logo" aria-hidden>🛒</span>
            <span className="brand-name">WonderCart</span>
          </a>
        </div>

        <div className="nav-search">
          <input
            className="search-input"
            type="search"
            placeholder="Search products, brands and more"
            aria-label="Search products"
          />
        </div>

        <nav className="nav-actions" aria-label="Primary">
          <a className="nav-link" href="#">Collections</a>
          <a className="nav-link" href="#">Deals</a>
          <button className="btn-cart" aria-label="Open cart">
            <span className="cart-icon">🧺</span>
            <span className="cart-count">0</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
