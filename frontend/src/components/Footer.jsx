import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h4>WonderCart</h4>
          <p className="muted">Premium products,<br />curated for you.</p>
        </div>
        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li>Contact</li>
            <li>Shipping</li>
            <li>Returns</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} WonderCart - All rights reserved</div>
    </footer>
  );
}
