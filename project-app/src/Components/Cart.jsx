/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./User.css";
import axios from "axios";

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // Safely parse local storage user without crashing
  const getUserData = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Failed to parse user from localStorage:", error);
      return null;
    }
  };

  const userData = getUserData();
  const currentUserId = userData?.id || userData?._id || localStorage.getItem("userId");

  // 1. Auth Guard
  useEffect(() => {
    if (!currentUserId) {
      alert("Please log in to view your cart.");
      navigate("/login");
    }
  }, [currentUserId, navigate]);

  // 2. Fetch Cart Items
  const fetchCartItems = async () => {
    if (!currentUserId) return;
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:5000/api/cart/${currentUserId}`,
      );
      const data = await response.data;
      const items = Array.isArray(data) ? data : [];
      setCartItems(items);
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.error("Error fetching cart items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUserId]);

  // 3. Update Quantity (+ / -)
  const handleUpdateQuantity = async (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    setUpdatingId(cartId);

    // Optimistically update local state for instant UI response
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === cartId ? { ...item, quantity: newQuantity } : item
      )
    );

    try {
      const res = await axios.put(
        `http://localhost:5000/api/cart/update/${cartId}`,
        {
          quantity: newQuantity,
        }
      );
      if (res.status === 200 || res.data) {
        window.dispatchEvent(new Event("cartUpdated"));
      } else {
        fetchCartItems();
      }
    } catch (err) {
      console.error("Failed to update quantity:", err);
      fetchCartItems();
    } finally {
      setUpdatingId(null);
    }
  };

  // 4. Remove Item
  const handleRemoveItem = async (cartId) => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/cart/remove/${cartId}`,
      );
      if (res.status === 200 || res.data) {
        setCartItems((prev) => prev.filter((item) => item._id !== cartId));
        window.dispatchEvent(new Event("cartUpdated"));
      }
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  // Dynamically calculate grand total safely using reduce
  const totalAmount = cartItems.reduce((acc, item) => {
    const price = item.product?.price || item.product?.product_price || 0;
    return acc + price * item.quantity;
  }, 0);

  if (!currentUserId) {
    return null; // Prevents flashing raw content before navigation
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      {loading ? (
        <div className="container py-5 flex-grow-1 text-center">
          <div className="spinner-border text-navy my-5" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : cartItems.length === 0 ? (
        /* Empty Cart State */
        <div className="container py-5 flex-grow-1">
          <div className="text-center py-5 bg-white border rounded-4 shadow-sm my-4 px-4">
            <div className="d-inline-flex align-items-center justify-content-center bg-light rounded-circle mb-3" style={{ width: '70px', height: '70px' }}>
              <i className="bi bi-bag-fill fs-3 text-navy"></i>
            </div>
            <h3 className="font-heading fw-bold text-navy mb-2">Your Shopping Bag is Empty</h3>
            <p className="text-muted font-nav mx-auto mb-4" style={{ maxWidth: '500px' }}>
              We couldn't find any timepieces in your shopping bag.<br />Explore our luxury collection and find your perfect watch.
            </p>
            <Link to="/shop" className="btn btn-navy px-4 py-2 font-nav text-uppercase tracking-wider fw-bold small shadow-sm text-decoration-none d-inline-block text-white">
              <i className="bi bi-shop me-2"></i> Explore Timepieces
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex-grow-1">
          {/* Hero / Header Banner */}
          <div className="cart-header-banner mb-5">
            <div className="container text-center">
              <span className="text-uppercase text-blue fw-bold small tracking-wider font-nav">ChronoVault Boutique Bag</span>
              <h1 className="font-heading display-6 fw-bold text-navy mt-1 mb-2">Your Shopping Bag</h1>
              <p className="text-secondary font-nav mx-auto mb-0" style={{ maxWidth: '620px' }}>
                Review your selected timepieces before proceeding to secure checkout. All orders include complimentary insured delivery and a 2-year warranty.
              </p>
            </div>
          </div>

          <div className="container pb-5">
            <div className="row g-4">
              {/* Items Table (col-lg-8) */}
              <div className="col-lg-8 mb-4">
                <div className="table-responsive bg-white border rounded-3 shadow-sm">
                  <table className="table table-luxury align-middle mb-0">
                    <thead className="bg-light text-uppercase font-nav border-bottom">
                      <tr>
                        <th className="py-3 ps-4 text-navy fw-bold text-start" style={{ minWidth: '260px', fontSize: '0.82rem', letterSpacing: '0.06em' }}>TIMEPIECE</th>
                        <th className="py-3 text-end text-navy fw-bold" style={{ fontSize: '0.82rem', letterSpacing: '0.06em' }}>PRICE</th>
                        <th className="py-3 text-center text-navy fw-bold" style={{ width: '140px', fontSize: '0.82rem', letterSpacing: '0.06em' }}>QUANTITY</th>
                        <th className="py-3 text-end text-navy fw-bold" style={{ fontSize: '0.82rem', letterSpacing: '0.06em' }}>TOTAL</th>
                        <th className="py-3 pe-4 text-center" style={{ width: '50px' }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => {
                        const prod = item.product || {};
                        const itemPrice = prod.price || prod.product_price || 0;
                        const brandName = prod.brand || 'CHRONOVAULT';
                        const itemPic = prod.product_pic || prod.pic;
                        const itemName = prod.product_name || prod.name || 'Watch';

                        return (
                          <tr key={item._id}>
                            <td className="py-3 ps-4 text-start">
                              <div className="d-flex align-items-center gap-3 text-start">
                                <Link to="/shop" className="flex-shrink-0">
                                  <img
                                    src={itemPic}
                                    alt={itemName}
                                    style={{ width: '64px', height: '64px', objectFit: 'contain', background: '#f8fafc' }}
                                    className="rounded-3 border p-1"
                                    onError={(e) => { e.target.onerror = null; e.target.src = '/img/p1.png'; }}
                                  />
                                </Link>
                                <div className="text-start">
                                  <span className="text-uppercase font-nav tracking-wider small d-block mb-1 text-start" style={{ fontSize: '0.78rem', letterSpacing: '0.05em', color: '#8899a6' }}>
                                    {brandName}
                                  </span>
                                  <Link to="/shop" className="font-nav fw-bold text-navy text-decoration-none fs-6 d-block text-start" style={{ lineHeight: '1.35' }}>
                                    {itemName}
                                  </Link>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 text-end font-num" style={{ fontSize: '1.05rem' }}>
                              <span className="fw-bold text-navy">₹{Number(itemPrice).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </td>
                            <td className="py-3 text-center" style={{ width: '140px' }}>
                              <div className="cart-qty-pill shadow-sm border bg-light d-inline-flex align-items-center rounded-3" style={{ height: '36px' }}>
                                <button
                                  className="cart-qty-btn text-navy text-decoration-none px-2 d-flex align-items-center justify-content-center border-0 bg-transparent"
                                  disabled={updatingId === item._id || item.quantity <= 1}
                                  onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                                  title="Decrease Quantity"
                                >
                                  <i className="bi bi-dash" style={{ fontSize: '0.9rem' }}></i>
                                </button>
                                <span className="cart-qty-val font-num fw-bold text-navy px-2 d-flex align-items-center justify-content-center" style={{ minWidth: '32px', fontSize: '0.9rem' }}>
                                  {item.quantity}
                                </span>
                                <button
                                  className="cart-qty-btn text-navy text-decoration-none px-2 d-flex align-items-center justify-content-center border-0 bg-transparent"
                                  disabled={updatingId === item._id}
                                  onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                                  title="Increase Quantity"
                                >
                                  <i className="bi bi-plus" style={{ fontSize: '0.9rem' }}></i>
                                </button>
                              </div>
                            </td>
                            <td className="py-3 text-end fw-bold text-navy font-num" style={{ fontSize: '1.05rem' }}>
                              ₹{(itemPrice * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="py-3 pe-4 text-center">
                              <button
                                onClick={() => handleRemoveItem(item._id)}
                                className="text-danger text-decoration-none p-1 fs-5 d-inline-block border-0 bg-transparent"
                                title="Remove Timepiece"
                              >
                                <i className="bi bi-trash3"></i>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Action Buttons Bar */}
                <div className="d-flex justify-content-between align-items-center mt-3 text-start">
                  <Link to="/shop" className="btn btn-luxury-outline btn-sm px-3 py-2 font-nav text-uppercase fw-semibold tracking-wider text-decoration-none rounded-3">
                    <i className="bi bi-arrow-left me-1"></i> Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Order Summary Sidebar (col-lg-4) */}
              <div className="col-lg-4 mb-4 text-start">
                <div className="p-4 p-md-4 bg-white border rounded-4 shadow-sm text-start">
                  <div className="d-flex align-items-center gap-3 mb-4 text-start">
                    <i className="bi bi-receipt fs-4 text-blue"></i>
                    <div className="text-start">
                      <h4 className="font-heading fw-bold text-navy mb-0 text-start">Order Summary</h4>
                      <small className="text-muted font-nav d-block text-start">Summary of timepieces in your bag.</small>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted font-nav">Bag Subtotal ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span>
                    <span className="fw-semibold font-num text-navy">₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted font-nav">Estimated Shipping</span>
                    <span className="text-success fw-bold">FREE</span>
                  </div>

                  <hr className="my-3 opacity-25" />

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <span className="fs-5 fw-bold font-heading text-navy">Total Amount</span>
                    <span className="fs-4 fw-bold text-navy font-num">₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>

                  <button
                    onClick={() => navigate('/checkout')}
                    className="btn btn-navy w-100 py-3 text-center d-block font-nav text-uppercase tracking-wider fw-bold small shadow-sm text-white border-0 rounded-3"
                  >
                    Proceed To Checkout <i className="bi bi-arrow-right ms-1"></i>
                  </button>

                  <div className="text-center mt-3 text-muted small" style={{ fontSize: '0.8rem' }}>
                    <i className="bi bi-shield-lock me-1 text-navy"></i> 256-Bit SSL Encrypted Express Checkout
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
