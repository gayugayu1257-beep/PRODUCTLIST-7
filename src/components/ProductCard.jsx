import "./ProductCard.css";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>

      <p className="price">{product.price}</p>

      <p className={`status ${product.status.replaceAll(" ", "-")}`}>
        {product.status}
      </p>

      <button onClick={() => onAddToCart(product)}>
  Add to Cart
</button>

    </div>
  );
}
