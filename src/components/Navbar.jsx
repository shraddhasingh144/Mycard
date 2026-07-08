import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";

export default function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      {/* Logo */}
      <h2 className="logo">🛍️ MyStore</h2>

      {/* Search Bar */}
      <div className="search-box">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Icons */}
      <div className="nav-icons">
        <span className="icon">
          <FaHeart />
        </span>

        <span className="icon">
          <FaShoppingCart />
        </span>

        <span className="icon">
          <FaUserCircle />
        </span>
      </div>
    </nav>
  );
}