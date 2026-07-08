import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);

  const api = "https://fakestoreapi.com/products";

  const getData = async () => {
    try {
      const response = await fetch(api);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // Dynamic Categories
  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter Products
  let filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" || product.category === category;

    return matchSearch && matchCategory;
  });

  // Sorting
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (loading) {
    return <h1 className="loading">Loading...</h1>;
  }

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      {/* Hero */}
      <div className="hero">
        <h1>🛍️ Welcome To MyStore</h1>
        <p>Best Deals • Big Discounts • Free Delivery</p>
      </div>

      {/* Offer Banner */}
      <div className="offer-banner">
        🔥 Flat 30% OFF on Every Product | Use Code:
        <b> MYSTORE30</b>
      </div>

      {/* Filters */}
      <div className="filters">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)}>
            {cat === "all"
              ? "All"
              : cat === "men's clothing"
              ? "Men"
              : cat === "women's clothing"
              ? "Women"
              : cat === "electronics"
              ? "Electronics"
              : cat === "jewelery"
              ? "Jewellery"
              : cat}
          </button>
        ))}

        <select
          className="sort"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
        </select>
      </div>

      {/* Products */}
      <div className="container">
        {filteredProducts.map((product) => (
          <div className="card" key={product.id}>
            <span className="offer">
              {Math.floor(Math.random() * 31) + 20}% OFF
            </span>

            <span className="heart">❤</span>

            <span className="best">Best Seller</span>

            <img src={product.image} alt={product.title} />

            <div className="card-body">
              <h3>{product.title}</h3>

              <p className="category">
                <b>Category:</b> {product.category}
              </p>

              <p className="desc">{product.description}</p>

              <h2 className="price">${product.price}</h2>

              <p>
                ⭐ {product.rating.rate} ({product.rating.count} Reviews)
              </p>

              <p className="delivery">
                {product.price > 50
                  ? "🚚 Free Delivery"
                  : "🚚 Delivery Charge ₹49"}
              </p>

              <p className="stock">
                📦 Only {Math.floor(Math.random() * 10) + 1} Left
              </p>

              <p className="coupon">
                🎟 Use Code <b>SAVE{product.id}0</b>
              </p>

              <button>🛒 Buy Now</button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="footer">
        <h2>🛍️ MyStore</h2>
        <p>© 2026 MyStore | All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;