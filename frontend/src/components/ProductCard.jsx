import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-details">
        <h2>{product.name}</h2>
        <p className="price-actual">₹{product.actualPrice}</p>
        <p className="price-discounted">₹{product.discountedPrice}</p>
      </div>
    </div>
  );
}

export default ProductCard;