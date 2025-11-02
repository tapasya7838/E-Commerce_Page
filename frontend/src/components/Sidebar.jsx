import './Sidebar.css';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="filter-group">
        <h3>Categories</h3>
        <ul>
          <li><a href="#">All</a></li>
          <li><a href="#">Electronics</a></li>
          <li><a href="#">Home & Living</a></li>
          <li><a href="#">Fashion</a></li>
          <li><a href="#">Beauty</a></li>
        </ul>
      </div>

      <div className="filter-group">
        <h3>Price</h3>
        <div className="price-range">
          <input type="range" min="0" max="100" defaultValue="50" />
        </div>
      </div>

      <div className="filter-group">
        <h3>Brands</h3>
        <label><input type="checkbox" />Puma</label>
        <label><input type="checkbox" />Zara</label>
        <label><input type="checkbox" />Adidas</label>
      </div>
    </div>
  );
}
