export default function ProductCard({ product }) {
  return (
    <div className="card">

      <img src={product.image} alt={product.title} />

      <div className="card-body">

        <h3>{product.title}</h3>

        <p className="category">
          Category: {product.category}
        </p>

        <p className="desc">
          {product.description}
        </p>

        <h2 className="price">
          ${product.price}
        </h2>

        <p>
          ⭐ {product.rating.rate} ({product.rating.count} Reviews)
        </p>

        <button>Add To Cart</button>

      </div>

    </div>
  );
}