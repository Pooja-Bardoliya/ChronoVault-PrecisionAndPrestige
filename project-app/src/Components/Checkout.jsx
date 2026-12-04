import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./User.css";
import axios from "axios";

export default function Checkout() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  // Get logged-in user
  const getUserData = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  const userData = getUserData();
  const currentUserId = userData?.id || userData?._id || localStorage.getItem("userId");

  useEffect(() => {
    if (userData && userData.address) {
      setAddress(userData.address);
    }
  }, []);

  // Fetch cart
  const fetchCart = async () => {
    if (!currentUserId) return;

    try {
      const response = await axios.get(
        `http://localhost:5000/api/cart/${currentUserId}`
      );

      const data = await response.data;

      setCartItems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!currentUserId) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    fetchCart();
  }, [currentUserId, navigate]);

  // Calculate total
  const totalAmount = cartItems.reduce((total, item) => {
    const price =
      item.product?.price ||
      item.product?.product_price ||
      0;

    return total + price * item.quantity;
  }, 0);

  // Place Order
  const handlePlaceOrder = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    if (!address.trim()) {
      alert("Please enter your shipping address");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    try {
      setPlacingOrder(true);

      // Convert cart data into Order products format
      const products = cartItems.map((item) => {
        const price =
          item.product?.price ||
          item.product?.product_price ||
          0;

        return {
          product: item.product._id || item.product.id || item.product,
          quantity: item.quantity,
          price: price,
          product_name: item.product?.product_name || item.product?.name || "",
          product_pic: item.product?.pic || item.product?.product_pic || "",
        };
      });

      // Create order
      const response = await axios.post(
        "http://localhost:5000/api/order/add",
        {
          user: currentUserId,
          products: products,
          totalAmount: totalAmount,
          address: address.trim(),
          paymentMethod: paymentMethod,
          paymentStatus: paymentMethod === "ONLINE" ? "Paid" : "Pending",
          orderStatus: "Pending",
        }
      );

      const data = response.data;

      if (response.status === 200 || response.status === 201 || data) {
        // Clear cart after successful order
        for (const item of cartItems) {
          await axios.delete(
            `http://localhost:5000/api/cart/remove/${item._id}`,
          );
        }

        window.dispatchEvent(new Event("cartUpdated"));
        alert("Order placed successfully!");

        // Go to confirm order page
        const newOrderId = data.order?._id || data.order?.id;
        if (newOrderId) {
          navigate(`/confirm_order?order_id=${newOrderId}`, { state: { orderId: newOrderId } });
        } else {
          navigate("/confirm_order");
        }
      } else {
        alert(data.message || "Failed to place order");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Something went wrong while placing the order.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (!currentUserId) {
    return null;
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
        <div className="container py-5 flex-grow-1">
          <div className="text-center py-5 bg-white border rounded-4 shadow-sm my-4 px-4">
            <div className="d-inline-flex align-items-center justify-content-center bg-light rounded-circle mb-3" style={{ width: '70px', height: '70px' }}>
              <i className="bi bi-bag-check fs-3 text-navy"></i>
            </div>
            <h3 className="font-heading fw-bold text-navy mb-2">Your Bag is Empty</h3>
            <p className="text-muted font-nav mx-auto mb-4" style={{ maxWidth: '500px' }}>
              Add some luxury timepieces to your cart before checking out.
            </p>
            <Link to="/shop" className="btn btn-navy px-4 py-2 font-nav text-uppercase tracking-wider fw-bold small shadow-sm text-decoration-none d-inline-block text-white">
              <i className="bi bi-shop me-2"></i> Explore Timepieces
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex-grow-1">
          {/* Header Banner */}
          <div className="checkout-header-banner mb-5">
            <div className="container text-center">
              <span className="text-uppercase text-blue fw-bold small tracking-wider font-nav">ChronoVault Concierge</span>
              <h1 className="font-heading display-6 fw-bold text-navy mt-1 mb-2">Express Checkout</h1>
              <p className="text-secondary font-nav mx-auto mb-0" style={{ maxWidth: '640px' }}>
                Complete your shipping address and payment selection below. All orders include complimentary insured delivery and a 2-year warranty.
              </p>
            </div>
          </div>

          <div className="container pb-5">
            <div className="row g-4 text-start">
              {/* LEFT SIDE - ADDRESS & PAYMENT */}
              <div className="col-lg-7 text-start">
                {/* 1. Shipping Address Card */}
                <div className="p-4 p-md-5 bg-white border rounded-4 shadow-sm mb-4 text-start">
                  <div className="d-flex align-items-center mb-4 text-start">
                    <i className="bi bi-geo-alt fs-4 text-navy me-3"></i>
                    <div className="text-start">
                      <h4 className="font-heading fw-bold mb-0 text-navy text-start">Shipping Address</h4>
                      <small className="text-muted font-nav d-block text-start">Enter your complete delivery address for insured boutique shipping.</small>
                    </div>
                  </div>

                  <form onSubmit={handlePlaceOrder} className="text-start">
                    <div className="mb-0 text-start">
                      <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">Address *</label>
                      <textarea
                        className="form-control form-control-lg fs-6 text-start"
                        rows="4"
                        placeholder="Enter your full street address..."
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                      ></textarea>
                    </div>
                  </form>
                </div>

                {/* 2. Payment Method Card */}
                <div className="p-4 p-md-5 bg-white border rounded-4 shadow-sm text-start">
                  <div className="d-flex align-items-center mb-4 text-start">
                    <i className="bi bi-credit-card-2-front fs-4 text-navy me-3"></i>
                    <div className="text-start">
                      <h4 className="font-heading fw-bold mb-0 text-navy text-start">Payment Method</h4>
                      <small className="text-muted font-nav d-block text-start">Select your payment option to complete the order.</small>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-3 text-start">
                    <label className={`payment-option-card d-flex align-items-center justify-content-between text-start ${paymentMethod === 'COD' ? 'active' : ''}`}>
                      <div className="d-flex align-items-center gap-3 text-start">
                        <input
                          className="form-check-input my-0"
                          type="radio"
                          name="payment"
                          value="COD"
                          checked={paymentMethod === "COD"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        <span className="fw-bold text-navy font-nav">
                          <i className="bi bi-cash-stack text-blue me-2"></i> Cash on Delivery (COD)
                        </span>
                      </div>
                    </label>

                    <label className={`payment-option-card d-flex align-items-center justify-content-between text-start ${paymentMethod === 'ONLINE' ? 'active' : ''}`}>
                      <div className="d-flex align-items-center gap-3 text-start">
                        <input
                          className="form-check-input my-0"
                          type="radio"
                          name="payment"
                          value="ONLINE"
                          checked={paymentMethod === "ONLINE"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        <span className="fw-bold text-navy font-nav">
                          <i className="bi bi-globe text-blue me-2"></i> Online Payment (ONLINE)
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - ORDER REVIEW */}
              <div className="col-lg-5 text-start">
                <div className="p-4 p-md-4 bg-white border rounded-4 shadow-sm text-start">
                  <div className="d-flex align-items-center gap-3 mb-4 text-start">
                    <i className="bi bi-clipboard-check fs-4 text-blue"></i>
                    <div className="text-start">
                      <h4 className="font-heading fw-bold text-navy mb-0 text-start">Order Review</h4>
                      <small className="text-muted font-nav d-block text-start">Summary of timepieces in your order.</small>
                    </div>
                  </div>

                  {/* Cart Items List */}
                  <div className="mb-4 text-start" style={{ maxHeight: '340px', overflowY: 'auto' }}>
                    {cartItems.map((item) => {
                      const prod = item.product || {};
                      const price = prod.price || prod.product_price || 0;
                      const brandName = prod.brand || 'CHRONOVAULT';
                      const itemPic = prod.product_pic || prod.pic || '/img/p1.png';
                      const itemName = prod.product_name || prod.name || 'Watch';

                      return (
                        <div key={item._id} className="d-flex align-items-center justify-content-between py-3 border-bottom text-start">
                          <div className="d-flex align-items-center gap-3 text-start">
                            <img
                              src={itemPic}
                              alt={itemName}
                              style={{ width: '52px', height: '52px', objectFit: 'contain', background: '#f8fafc' }}
                              className="rounded-3 border p-1"
                              onError={(e) => { e.target.onerror = null; e.target.src = '/img/p1.png'; }}
                            />
                            <div className="text-start">
                              <span className="text-uppercase font-nav tracking-wider small d-block" style={{ fontSize: '0.72rem', color: '#8899a6' }}>
                                {brandName}
                              </span>
                              <h6 className="font-nav fw-bold text-navy mb-1 text-start" style={{ fontSize: '0.88rem' }}>
                                {itemName}
                              </h6>
                              <small className="text-muted font-num d-block text-start" style={{ fontSize: '0.8rem' }}>
                                Qty: {item.quantity} × ₹{Number(price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </small>
                            </div>
                          </div>
                          <span className="fw-bold text-navy font-num ms-2" style={{ fontSize: '0.95rem' }}>
                            ₹{(price * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted font-nav">Subtotal</span>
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
                    type="button"
                    className="btn btn-navy w-100 py-3 text-center d-block font-nav text-uppercase tracking-wider fw-bold small shadow-sm text-white border-0 rounded-3"
                    disabled={placingOrder}
                    onClick={handlePlaceOrder}
                  >
                    {placingOrder ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span> Placing Order...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-lock-fill me-2"></i> PLACE ORDER NOW
                      </>
                    )}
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