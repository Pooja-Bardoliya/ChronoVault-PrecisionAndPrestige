import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./User.css";

export default function Header() {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.toLowerCase();
  const isHome = currentPath === "/" || currentPath === "/home";
  const isCategory = currentPath === "/category";
  const isShop = currentPath === "/shop";
  const isAbout = currentPath === "/about";
  const isContact = currentPath === "/contact";
  const isCart = currentPath === "/cart";

  // Helper to safely extract user ID
  const getUserId = () => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        return parsed._id || parsed.id || localStorage.getItem("userId") || null;
      }
      return localStorage.getItem("userId") || null;
    } catch (error) {
      return localStorage.getItem("userId") || null;
    }
  };

  // Fetch real-time cart items from API
  const fetchCartCount = async () => {
    const userId = getUserId();
    if (!userId) {
      setCartCount(0);
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/cart/${userId}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setCartCount(data.length);
        }
      }
    } catch (error) {
      console.error("Error fetching cart count:", error);
    }
  };

  // Get logged-in user & cart count
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Invalid user data:", error);
        localStorage.removeItem("user");
      }
    }

    fetchCartCount();

    const handleCartUpdated = () => {
      fetchCartCount();
    };

    window.addEventListener("cartUpdated", handleCartUpdated);
    window.addEventListener("storage", handleCartUpdated);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdated);
      window.removeEventListener("storage", handleCartUpdated);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".dropdown")) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setCartCount(0);
    setShowDropdown(false);

    // Go to home page
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
  };

  return (
    <div className="sticky-top bg-white border-bottom shadow-sm" style={{ position: "sticky", top: 0, zIndex: 1040 }}>

      {/* TOP MAIN HEADER */}
      <header className="main-header py-3 border-bottom-0">
        <div className="container">
          <div className="row align-items-center">

            {/* Brand Logo */}
            <div className="col-md-4 col-6">
              <Link to="/" className="brand-logo text-decoration-none">
                <span className="brand-text">
                  CHR<img src="/img/blue_watch.svg" className="watch-o-letter" alt="O" />NO<span className="brand-blue">VAULT</span>
                </span>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="col-md-5 d-none d-md-block">
              <form onSubmit={handleSearch}>
                <div className="input-group search-input-group">
                  <input
                    type="text"
                    name="search"
                    className="form-control"
                    placeholder="Search watches or categories..."
                  />
                  <button className="btn btn-search" type="submit" aria-label="Search">
                    <i className="bi bi-search"></i>
                  </button>
                </div>
              </form>
            </div>

            {/* User Info & Cart Icon */}
            <div className="col-md-3 col-6 text-end">
              <div className="d-inline-flex align-items-center gap-3">
                {!user ? (
                  <Link to="/login" className="text-dark fw-bold text-decoration-none small">
                    <i className="bi bi-person me-1 fs-5"></i> Login
                  </Link>
                ) : (
                  <div className="dropdown position-relative">
                    <button
                      type="button"
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="btn p-0 text-dark fw-bold text-decoration-none dropdown-toggle no-caret small d-inline-flex align-items-center bg-transparent border-0"
                      id="userMenu"
                      aria-expanded={showDropdown}
                    >
                      <i className="bi bi-person me-1 fs-5"></i>
                      {user.username || user.name || user.email}
                    </button>
                    <ul
                      className={`dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-1 ${showDropdown ? "show" : ""}`}
                      aria-labelledby="userMenu"
                    >
                      <li>
                        <Link className="dropdown-item py-2" to="/my_orders" onClick={() => setShowDropdown(false)}>
                          <i className="bi bi-box-seam me-2"></i> My Orders
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item py-2" to="/profile" onClick={() => setShowDropdown(false)}>
                          <i className="bi bi-person-badge me-2"></i> Profile
                        </Link>
                      </li>
                      <li>
                        <hr className="dropdown-divider my-1" />
                      </li>
                      <li>
                        <button
                          onClick={handleLogout}
                          className="dropdown-item py-2 text-danger border-0 bg-transparent text-start w-100"
                        >
                          <i className="bi bi-box-arrow-right me-2"></i> Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                )}

                <Link to="/cart" className="text-dark fs-5 position-relative ms-2" title="Cart">
                  <i className="bi bi-bag"></i>
                  <span className="nav-icon-badge">{cartCount}</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* LUXURY NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-0 border-top">
        <div className="container">
          <button
            className="navbar-toggler my-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#miniNavbar"
            aria-controls="miniNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-center" id="miniNavbar">
            <ul className="navbar-nav navbar-nav-luxury">
              <li className="nav-item">
                <Link className={`nav-link ${isHome ? "active" : ""}`} to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isCategory ? "active" : ""}`} to="/category">Category</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isShop ? "active" : ""}`} to="/shop">Shop</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isAbout ? "active" : ""}`} to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isContact ? "active" : ""}`} to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isCart ? "active" : ""}`} to="/cart">Cart ({cartCount})</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

    </div>
  );
}

