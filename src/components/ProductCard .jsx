export default function ProductCard({ product }) {
  return (
    <div className="product-container">
      <div className="product-image">
        {product.onSale && <span className="sale-badge">SALE</span>}
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <h2>{product.title}</h2>
        <h4>{product.category}</h4>
        <p>
          {product.price.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
          })}
        </p>
      </div>
    </div>
  );
}
