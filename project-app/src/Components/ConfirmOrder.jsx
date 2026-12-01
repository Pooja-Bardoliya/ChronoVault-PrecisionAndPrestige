import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams, useLocation, useParams, Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./User.css";
import axios from "axios";

export default function ConfirmOrder() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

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

  const orderId = id || searchParams.get("order_id") || searchParams.get("id") || location.state?.orderId;

  useEffect(() => {
    if (!currentUserId) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const fetchOrderDetails = async () => {
      try {
        setLoading(true);
        if (orderId) {
          const res = await axios.get(`http://localhost:5000/api/order/${orderId}`);
          const data = res.data;
          if (data && (data._id || data.id || data.order)) {
            setOrder(data.order || data);
          } else {
            // fallback to latest order for user
            fetchLatestUserOrder();
          }
        } else {
          fetchLatestUserOrder();
        }
      } catch (err) {
        console.error("Error loading order:", err);
        fetchLatestUserOrder();
      } finally {
        setLoading(false);
      }
    };

    const fetchLatestUserOrder = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/order/user/${currentUserId}`);
        const data = res.data;
        if (Array.isArray(data) && data.length > 0) {
          // Sort by createdAt descending
          const sorted = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          setOrder(sorted[0]);
        }
      } catch (e) {
        console.error("Error loading user orders:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [currentUserId, orderId, navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (!currentUserId) {
    return null;
  }

  const orderNumber = order?._id ? order._id.toUpperCase().slice(-8) : "N/A";
  const orderDate = order?.createdAt
    ? new Date(order.createdAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    : new Date().toLocaleDateString("en-IN");

  const customerName =
    order?.user?.fullname ||
    order?.user?.name ||
    order?.user?.username ||
    userData?.fullname ||
    userData?.name ||
    userData?.username ||
    "Valued Customer";

  const productsList = order?.products || [];
  const paymentType = order?.paymentMethod === "ONLINE" ? "Online Payment" : "Cash on Delivery (COD)";

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <style>{`
        @media print {
          body { background: #ffffff !important; }
          .no-print, header, nav, footer, .main-footer { display: none !important; }
          #printable-receipt { border: none !important; box-shadow: none !important; padding: 0 !important; }
        }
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

      {loading ? (
        <div className="container py-5 flex-grow-1 text-center">
          <div className="spinner-border text-navy my-5" role="status">
            <span className="visually-hidden">Loading Order Confirmation...</span>
          </div>
        </div>
      ) : !order ? (
        <div className="container py-5 flex-grow-1">
          <div className="text-center py-5 bg-white border rounded-4 shadow-sm my-4 px-4">
            <div className="d-inline-flex align-items-center justify-content-center bg-light rounded-circle mb-3" style={{ width: '70px', height: '70px' }}>
              <i className="bi bi-x-circle fs-3 text-danger"></i>
            </div>
            <h3 className="font-heading fw-bold text-navy mb-2">No Order Details Found</h3>
            <p className="text-muted font-nav mx-auto mb-4" style={{ maxWidth: '500px' }}>
              We couldn't retrieve the details for this order. Please check your order history.
            </p>
            <Link to="/my_orders" className="btn btn-navy px-4 py-2 font-nav text-uppercase tracking-wider fw-bold small shadow-sm text-decoration-none d-inline-block text-white">
              <i className="bi bi-bag-check me-2"></i> View My Orders
            </Link>
          </div>
        </div>
      ) : (
        <div className="container py-5 flex-grow-1">
          <div className="row justify-content-center">
            <div className="col-lg-9 col-xl-8">
              {/* Top Confirmation Greeting (Hidden on Print) */}
              <div className="text-center mb-4 no-print">
                <div
                  className="d-inline-flex align-items-center justify-content-center bg-success text-white rounded-circle shadow-sm mb-3"
                  style={{ width: "70px", height: "70px" }}
                >
                  <i className="bi bi-check-lg fs-2"></i>
                </div>
                <span className="text-uppercase text-success fw-bold small tracking-wider font-nav d-block mb-1">
                  Order Confirmed
                </span>
                <h1 className="font-heading display-6 fw-bold text-navy mb-2">
                  Thank You For Your Order!
                </h1>
                <p className="text-muted font-nav mx-auto mb-4" style={{ maxWidth: "580px" }}>
                  Your order <strong className="text-navy font-num">#{orderNumber}</strong> has been received and is currently being processed by our horology specialists.
                </p>
              </div>

              {/* OFFICIAL ORDER RECEIPT CARD */}
              <div id="printable-receipt" className="bg-white border rounded-4 p-4 p-md-5 text-start shadow-sm mb-4">
                {/* Company Header & Logo Row */}
                <div className="row align-items-center mb-5 g-3">
                  <div className="col-sm-7 text-start">
                    <h4 className="font-heading fw-bold text-navy mb-1 text-start">ChronoVault Boutique</h4>
                    <p className="text-muted small font-nav mb-0 text-start">
                      101, Luxury Avenue, Vesu<br />
                      Surat, Gujarat 395007
                    </p>
                  </div>
                  <div className="col-sm-5 text-sm-end">
                    <div className="d-inline-block border rounded-4 p-3 bg-light text-center px-4">
                      <Link to="/" className="brand-logo text-decoration-none d-inline-block mb-1" style={{ fontSize: "1.3rem" }}>
                        <span className="brand-text">
                          CHR<img src="/img/blue_watch.svg" className="watch-o-letter" alt="O" style={{ height: "1.08em", width: "auto", verticalAlign: "-0.15em", margin: "0 2px 0 1px" }} />NO<span className="brand-blue">VAULT</span>
                        </span>
                      </Link>
                      <small className="text-muted font-nav d-block text-uppercase" style={{ fontSize: "0.65rem", letterSpacing: "1.5px" }}>
                        PRECISION &amp; PRESTIGE
                      </small>
                    </div>
                  </div>
                </div>

                {/* Main Receipt Title */}
                <div className="text-sm-end mb-5">
                  <h1 className="font-heading fw-bold text-navy text-uppercase tracking-wider display-4 mb-0" style={{ letterSpacing: "3px" }}>
                    ORDER RECEIPT
                  </h1>
                </div>

                {/* Billed To & Order Details Row */}
                <div className="row mb-5 g-4 text-start">
                  <div className="col-sm-7 text-start">
                    <span className="text-uppercase text-secondary font-nav tracking-wider small fw-bold d-block mb-2 text-start" style={{ fontSize: "0.75rem" }}>
                      BILLED TO
                    </span>
                    <h5 className="fw-bold text-navy font-nav mb-1 text-start">{customerName}</h5>
                    <p className="text-muted small font-nav mb-0 text-start" style={{ maxWidth: '320px' }}>
                      {order.address}
                    </p>
                  </div>
                  <div className="col-sm-5 text-sm-end font-nav d-flex flex-column justify-content-end">
                    <div className="mb-1">
                      <span className="fw-bold text-navy me-2">Receipt ID:</span>
                      <span className="font-num fw-bold text-navy">#{orderNumber}</span>
                    </div>
                    <div className="mb-1">
                      <span className="fw-bold text-navy me-2">Receipt date:</span>
                      <span className="font-num text-muted">{orderDate}</span>
                    </div>
                    <div>
                      <span className="fw-bold text-navy me-2">Payment:</span>
                      <span className="text-muted">{paymentType}</span>
                    </div>
                  </div>
                </div>

                {/* Line Items Table */}
                {productsList.length > 0 && (
                  <div className="table-responsive mb-4 text-start">
                    <table className="table font-nav align-middle mb-0 text-start" style={{ borderTop: "2px solid #0b1a33", borderBottom: "2px solid #0b1a33" }}>
                      <thead>
                        <tr className="text-navy">
                          <th className="py-3 font-nav fw-bold text-uppercase text-start" style={{ width: "10%", fontSize: "0.8rem" }}>
                            QTY
                          </th>
                          <th className="py-3 font-nav fw-bold text-uppercase text-start" style={{ width: "55%", fontSize: "0.8rem" }}>
                            Description
                          </th>
                          <th className="py-3 font-nav fw-bold text-uppercase text-end" style={{ width: "17.5%", fontSize: "0.8rem" }}>
                            Unit Price
                          </th>
                          <th className="py-3 font-nav fw-bold text-uppercase text-end" style={{ width: "17.5%", fontSize: "0.8rem" }}>
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {productsList.map((item, idx) => {
                          const prod = item.product || {};
                          const price = Number(item.price || prod.price || prod.product_price || 0);
                          const qty = Number(item.quantity || 1);
                          const itemSubtotal = price * qty;
                          const itemName = prod.product_name || prod.name || "Timepiece";
                          const brandName = prod.brand || "CHRONOVAULT";

                          return (
                            <tr key={idx}>
                              <td className="py-3 font-num fw-bold text-navy fs-6 text-start">{qty}</td>
                              <td className="py-3 text-start">
                                <div className="fw-bold text-navy fs-6 text-start">{itemName}</div>
                                <small className="text-muted text-uppercase tracking-wider text-start d-block" style={{ fontSize: "0.7rem" }}>
                                  {brandName}
                                </small>
                              </td>
                              <td className="py-3 text-end font-num text-muted fs-6">
                                ₹{price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </td>
                              <td className="py-3 text-end font-num fw-bold text-navy fs-6">
                                ₹{itemSubtotal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Subtotal, Shipping & Total Box */}
                <div className="row justify-content-end mb-5 text-start">
                  <div className="col-sm-6 col-md-5 font-nav">
                    <div className="d-flex justify-content-between py-1">
                      <span className="text-muted">Subtotal</span>
                      <span className="font-num fw-semibold text-navy">
                        ₹{Number(order.totalAmount || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="d-flex justify-content-between py-1">
                      <span className="text-muted">Shipping</span>
                      <span className="text-success fw-bold">FREE</span>
                    </div>
                    <div className="d-flex justify-content-between py-3 my-2 border-top border-bottom border-dark border-2">
                      <span className="fw-bold text-navy fs-6 text-uppercase">Total Amount</span>
                      <span className="font-num fw-bold text-navy fs-5">
                        ₹{Number(order.totalAmount || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Notes & Support Section */}
                <div className="font-nav text-muted small pt-3 border-top text-start">
                  <h6 className="fw-bold text-navy mb-1 text-start">Notes</h6>
                  <p className="mb-2 text-start">
                    Thank you for your purchase! All timepieces include a 2-year international warranty and boutique certificate of authenticity. Please retain this receipt for warranty or servicing purposes.
                  </p>
                  <p className="mb-0 text-start">
                    For questions or concierge support, contact us at{" "}
                    <a href="mailto:concierge@chronovault.com" className="text-navy fw-bold text-decoration-none">
                      concierge@chronovault.com
                    </a>{" "}
                    or <span className="font-num fw-bold text-navy">+91 80000 55555</span>.
                  </p>
                </div>
              </div>

              {/* Action Buttons (Hidden on Print) */}
              <div className="d-flex flex-wrap justify-content-center gap-3 no-print mb-4">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="btn btn-outline-dark py-2 px-4 font-nav text-uppercase tracking-wider fw-bold small rounded-3"
                >
                  <i className="bi bi-printer me-2"></i> Print Receipt
                </button>
                <Link
                  to="/shop"
                  className="btn btn-luxury-dark py-2 px-4 font-nav text-uppercase tracking-wider fw-bold small shadow-sm rounded-3 text-white text-decoration-none"
                >
                  <i className="bi bi-bag-shopping me-2"></i> Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
