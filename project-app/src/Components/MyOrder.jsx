import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./User.css";
import axios from "axios";

export default function MyOrder() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get logged-in user
  const getUserData = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Error reading user:", error);
      return null;
    }
  };

  const userData = getUserData();
  const currentUserId = userData?.id || userData?._id || localStorage.getItem("userId");

  // Fetch user's orders
  const fetchOrders = async () => {
    if (!currentUserId) return;

    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/order/user/${currentUserId}`
      );

      const data = response.data;

      if (response.status === 200 || data) {
        // Sort newest first
        const sortedOrders = Array.isArray(data)
          ? data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          : [];
        setOrders(sortedOrders);
      } else {
        console.error(data?.message);
        setOrders([]);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  // Login check
  useEffect(() => {
    if (!currentUserId) {
      alert("Please login to view your orders.");
      navigate("/login");
      return;
    }

    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUserId, navigate]);

  // Status badge styling matching Pooja's palette
  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "Delivered":
      case "Completed":
        return { backgroundColor: "#dcfce7", color: "#15803d" };
      case "Shipped":
        return { backgroundColor: "#f3e8ff", color: "#7e22ce" };
      case "Confirmed":
      case "Processing":
        return { backgroundColor: "#e0f2fe", color: "#0284c7" };
      case "Cancelled":
        return { backgroundColor: "#fee2e2", color: "#b91c1c" };
      case "Pending":
      default:
        return { backgroundColor: "#fef3c7", color: "#b45309" };
    }
  };

  if (!currentUserId) {
    return null;
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <style>{`
        .font-heading {
          font-family: 'Playfair Display', Georgia, serif !important;
        }
        .font-nav, 
        .font-num {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
        }
        .tracking-wider {
          letter-spacing: 0.08em !important;
        }
        .btn-luxury-dark {
          background-color: #0b1a33;
          color: #ffffff;
          border: 1px solid #0b1a33;
          transition: all 0.25s ease;
        }
        .btn-luxury-dark:hover {
          background-color: #1e40af;
          color: #ffffff;
          border-color: #1e40af;
        }
      `}</style>

      {/* Hero / Header Banner */}
      <div className="py-5 bg-white border-bottom mb-5 text-center">
        <div className="container">
          <span className="text-uppercase text-blue fw-bold small tracking-wider font-nav">
            Customer Portfolio
          </span>
          <h1 className="font-heading display-6 fw-bold text-navy mt-1 mb-2">
            My Order History
          </h1>
          <p className="text-muted font-nav mx-auto mb-0" style={{ maxWidth: "580px" }}>
            Review your past purchases, view official order receipts, and track your luxury timepiece deliveries.
          </p>
        </div>
      </div>

      <div className="container pb-5 flex-grow-1 text-start">
        <div className="row justify-content-center text-start">
          <div className="col-lg-10 col-xl-9 text-start">
            {loading ? (
              <div className="text-center py-5 my-4">
                <div className="spinner-border text-navy mb-3" role="status">
                  <span className="visually-hidden">Loading orders...</span>
                </div>
                <p className="text-muted font-nav">Fetching your order history...</p>
              </div>
            ) : orders.length > 0 ? (
              <>
                <div className="d-flex align-items-center justify-content-between mb-4 text-start">
                  <h4 className="font-heading fw-bold text-navy mb-0 text-start">
                    Purchased Timepieces
                  </h4>
                  <span className="badge bg-white text-navy font-nav border px-3 py-2 rounded-pill font-num shadow-sm">
                    Total Orders: {orders.length}
                  </span>
                </div>

                {orders.map((order) => {
                  const status = order.orderStatus || "Pending";
                  const badgeStyle = getStatusBadgeStyle(status);
                  const orderIdShort = order._id ? order._id.toUpperCase().slice(-8) : "N/A";
                  const orderDate = order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })
                    : "N/A";
                  const products = order.products || [];

                  return (
                    /* LUXURY ORDER CARD */
                    <div
                      key={order._id}
                      className="bg-white border rounded-4 shadow-sm mb-4 overflow-hidden position-relative text-start"
                    >
                      {/* Top Header Bar */}
                      <div className="p-3 p-md-4 border-bottom bg-white text-start">
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 text-start">
                          <div className="text-start">
                            <h5 className="font-heading fw-bold text-navy font-num mb-1 text-start">
                              #ORDER-{orderIdShort}
                            </h5>
                            <small className="text-muted font-nav text-start d-block">
                              <i className="bi bi-calendar3 me-1 text-blue"></i>
                              Placed on {orderDate}
                            </small>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <span
                              className="badge rounded-pill font-nav px-3 py-2 fw-semibold"
                              style={{ ...badgeStyle, fontSize: "0.8rem" }}
                            >
                              {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
                            </span>
                            <Link
                              to={`/confirm_order?order_id=${order._id}`}
                              className="btn btn-outline-dark py-2 px-3 rounded-3"
                              title="View Receipt"
                              aria-label="View Receipt"
                            >
                              <i className="bi bi-receipt fs-6"></i>
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Card Body: Timepieces List */}
                      <div className="p-3 p-md-4 text-start">
                        {products.length > 0 ? (
                          <div className="d-flex flex-column gap-3 text-start">
                            {products.map((item, idx) => {
                              const prod = item.product || {};
                              const itemPic = prod.product_pic || prod.pic || "/img/p1.png";
                              const itemName = prod.product_name || prod.name || "Luxury Timepiece";
                              const brandName = prod.brand || "CHRONOVAULT";
                              const price = Number(item.price || prod.price || prod.product_price || 0);
                              const qty = Number(item.quantity || 1);
                              const isLast = idx === products.length - 1;

                              return (
                                <div
                                  key={idx}
                                  className={`d-flex align-items-center justify-content-between flex-wrap gap-3 text-start ${!isLast ? "pb-3 border-bottom" : ""
                                    }`}
                                >
                                  <div className="d-flex align-items-center gap-3 text-start">
                                    <div
                                      className="bg-light p-1 rounded-3 border d-flex align-items-center justify-content-center"
                                      style={{ width: "65px", height: "65px" }}
                                    >
                                      <img
                                        src={itemPic}
                                        alt={itemName}
                                        className="rounded-2 object-fit-contain w-100 h-100"
                                        onError={(e) => {
                                          e.target.onerror = null;
                                          e.target.src = "/img/p1.png";
                                        }}
                                      />
                                    </div>
                                    <div className="text-start">
                                      <h6 className="font-heading fw-bold text-navy mb-1 fs-6 text-start">
                                        {itemName}
                                      </h6>
                                      <div className="text-start">
                                        <span
                                          className="badge bg-light text-secondary border text-uppercase"
                                          style={{ fontSize: "0.65rem", letterSpacing: "0.5px" }}
                                        >
                                          {brandName}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-end font-nav">
                                    <span className="font-num fw-bold text-navy fs-6 d-block">
                                      ₹{price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                    <small className="text-muted font-num">
                                      Qty: <strong>{qty}</strong>
                                    </small>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="text-muted small">No product items found for this order.</div>
                        )}
                      </div>

                      {/* Card Footer */}
                      <div className="bg-light border-top p-3 px-md-4 font-nav d-flex flex-wrap align-items-center justify-content-between gap-2 text-start">
                        <div className="text-start">
                          <span className="text-muted small d-block" style={{ fontSize: "0.75rem" }}>
                            Payment Method
                          </span>
                          <span className="fw-bold text-navy small">
                            <i className="bi bi-credit-card me-1 text-blue"></i>
                            {order.paymentMethod === "ONLINE" ? "Online Payment (ONLINE)" : "Cash on Delivery (COD)"}
                          </span>
                        </div>
                        <div className="text-end">
                          <span className="text-muted small d-block" style={{ fontSize: "0.75rem" }}>
                            Total Amount Paid
                          </span>
                          <span className="font-num fw-bold text-navy fs-5">
                            ₹{Number(order.totalAmount || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            ) : (
              /* EMPTY ORDER HISTORY STATE */
              <div className="bg-white border rounded-4 p-5 text-center shadow-sm my-4">
                <div className="d-inline-flex align-items-center justify-content-center bg-light text-navy rounded-circle p-4 mb-3 border" style={{ width: "80px", height: "80px" }}>
                  <i className="bi bi-box-seam fs-1 text-navy"></i>
                </div>
                <h3 className="font-heading fw-bold text-navy mb-2">No Orders Placed Yet</h3>
                <p className="text-muted font-nav mx-auto mb-4" style={{ maxWidth: "460px" }}>
                  You have not placed any timepiece orders yet. Explore our luxury collection to find your next horological masterpiece.
                </p>
                <Link
                  to="/shop"
                  className="btn btn-luxury-dark py-2 px-4 font-nav text-uppercase tracking-wider fw-bold small rounded-3 text-white text-decoration-none d-inline-block"
                >
                  <i className="bi bi-bag-shopping me-2"></i> Explore Collection
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
