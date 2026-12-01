import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";
import AdminFooter from "./AdminFooter";
import axios from "axios";

export default function ShowOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all orders
  const getOrders = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/order");
      const data = await res.json();

      if (res.ok) {
        setOrders(Array.isArray(data) ? data : []);
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  // Update order status
  const updateOrderStatus = async (orderId, status) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/order/status/${orderId}`,
        {
          orderStatus: status,
        }
      );

      const data = res.data;

      if (res.status === 200 || data) {
        alert("Order status updated successfully!");
        getOrders();
      } else {
        alert(data?.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  // Delete order
  const deleteOrder = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:5000/api/order/${orderId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (res.ok) {
        alert("Order deleted successfully");
        setOrders((prev) => prev.filter((order) => order._id !== orderId));
      } else {
        alert(data.message || "Failed to delete order");
      }
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  return (
    <>
      {/* Embedded Custom Styles matching ShowProduct Luxury Theme */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Cinzel:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

        .so-container {
            max-width: 1320px;
            margin: 0 auto;
            font-family: 'Inter', sans-serif;
            text-align: left !important;
        }

        .so-inv-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-top: 0.8rem;
            margin-bottom: 1.8rem;
            flex-wrap: wrap;
            gap: 1.2rem;
            text-align: left !important;
        }

        .so-inv-header-text {
            flex: 1;
            min-width: 280px;
            text-align: left !important;
        }

        .so-inv-title {
            font-family: 'Cormorant Garamond', 'Cinzel', serif;
            font-size: 2.3rem;
            font-weight: 700;
            color: #0b132a;
            margin: 0 0 0.35rem 0;
            letter-spacing: -0.5px;
            text-align: left !important;
        }

        .so-inv-subtitle {
            font-family: 'Inter', sans-serif;
            font-size: 0.92rem;
            color: #64748b;
            margin: 0;
            line-height: 1.5;
            max-width: 850px;
            text-align: left !important;
        }

        .so-inv-add-btn {
            background: #0d1527;
            color: #ffffff !important;
            border: 1px solid rgba(255, 255, 255, 0.15);
            padding: 0.75rem 1.4rem;
            border-radius: 10px;
            font-family: 'Inter', sans-serif;
            font-weight: 700;
            font-size: 0.8rem;
            letter-spacing: 1px;
            text-transform: uppercase;
            text-decoration: none !important;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: 0 4px 14px rgba(13, 21, 39, 0.25);
            transition: all 0.25s ease;
            white-space: nowrap;
            cursor: pointer;
        }

        .so-inv-add-btn:hover {
            background: #172442;
            color: #ffffff !important;
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(13, 21, 39, 0.35);
        }

        /* MAIN CARD CONTAINER */
        .so-card {
            background: white;
            border-radius: 22px;
            box-shadow: 0 8px 24px rgba(10, 26, 47, 0.05);
            border: 1px solid #eef3f9;
            overflow: hidden;
            padding: 1.8rem 2rem;
            margin-bottom: 2rem;
            text-align: left !important;
        }

        /* TABLE STYLING */
        .so-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            margin: 0;
            text-align: left !important;
        }

        .so-table th {
            background: transparent;
            color: #64748b;
            font-size: 0.75rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            padding: 1rem 1.2rem;
            border-bottom: 1.5px solid #f1f5f9;
            white-space: nowrap;
            text-align: left;
        }

        .so-table th.text-end, .so-table th:last-child {
            text-align: right !important;
        }

        .so-table td {
            padding: 1.2rem 1.2rem;
            vertical-align: middle;
            border-bottom: 1px solid #f1f5f9;
            color: #1e293b;
            font-size: 0.88rem;
            font-weight: 400;
            text-align: left !important;
        }

        .so-table tr:last-child td {
            border-bottom: none;
        }

        .so-table tr:hover td {
            background: #f8fafc;
        }

        .so-sr-pill {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            width: 32px;
            height: 32px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: 500;
            color: #64748b;
            font-size: 0.8rem;
        }

        .so-id-badge {
            background: #f1f5f9;
            color: #0f172a;
            font-family: monospace;
            font-size: 0.78rem;
            padding: 0.25rem 0.5rem;
            border-radius: 6px;
            border: 1px solid #e2e8f0;
            display: inline-block;
        }

        .so-prod-thumb {
            width: 42px;
            height: 42px;
            border-radius: 8px;
            object-fit: contain;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            padding: 2px;
        }

        .so-status-select {
            height: 38px;
            padding: 0 0.75rem;
            border-radius: 8px;
            border: 1.5px solid #cbd5e1;
            background: #f8fafc;
            font-size: 0.82rem;
            font-weight: 500 !important;
            color: #0f172a;
            outline: none;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .so-status-select option {
            font-weight: 400 !important;
        }

        .so-status-select:focus {
            background: white;
            border-color: #0f172a;
        }

        .so-pay-pill-paid {
            background: #dcfce7;
            color: #15803d;
            font-size: 0.75rem;
            font-weight: 600;
            padding: 0.2rem 0.6rem;
            border-radius: 20px;
            display: inline-block;
        }

        .so-pay-pill-failed {
            background: #fee2e2;
            color: #b91c1c;
            font-size: 0.75rem;
            font-weight: 600;
            padding: 0.2rem 0.6rem;
            border-radius: 20px;
            display: inline-block;
        }

        .so-pay-pill-pending {
            background: #fef3c7;
            color: #b45309;
            font-size: 0.75rem;
            font-weight: 600;
            padding: 0.2rem 0.6rem;
            border-radius: 20px;
            display: inline-block;
        }

        /* ACTION BUTTONS */
        .so-action-btn {
            width: 36px;
            height: 36px;
            border-radius: 10px;
            border: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.95rem;
            cursor: pointer;
            text-decoration: none;
            transition: all 0.2s ease;
            margin: 0 3px;
        }

        .so-btn-del {
            background: #fee2e2;
            color: #dc2626;
        }

        .so-btn-del:hover {
            background: #dc2626;
            color: white;
        }
      `}</style>

      <AdminSidebar />
      <main className="main-content p-0">
        <AdminNavbar title="ALL ORDERS" />
        <div className="so-container px-4 py-2">
          {/* Header Banner */}
          <div className="so-inv-header">
            <div className="so-inv-header-text">
              <h2 className="so-inv-title">Customer Orders</h2>
              <p className="so-inv-subtitle">
                Monitor order fulfillment, track shipment status, manage payment records, and organize store transactions with precision.
              </p>
            </div>
          </div>

          {/* Main Table Card */}
          <div className="so-card">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2 text-muted fw-semibold" style={{ fontSize: "0.9rem" }}>
                  Fetching customer orders...
                </p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-bag-x text-muted" style={{ fontSize: "3rem" }}></i>
                <h5 className="mt-3 text-dark fw-bold">No Orders Found</h5>
                <p className="text-muted" style={{ fontSize: "0.88rem" }}>
                  No customer orders have been placed yet.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="so-table">
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>CUSTOMER</th>
                      <th>DATE</th>
                      <th>ITEMS PURCHASED</th>
                      <th>TOTAL</th>
                      <th>PAYMENT</th>
                      <th>ORDER STATUS</th>
                      <th className="text-end">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id}>
                        <td className="text-start">
                          <span className="so-id-badge">
                            #{order._id.substring(order._id.length - 8)}
                          </span>
                        </td>

                        {/* Customer */}
                        <td className="text-start">
                          {order.user ? (
                            <div>
                              <div className="fw-semibold text-dark" style={{ fontSize: "0.9rem" }}>
                                {order.user.name || order.user.username || "Customer"}
                              </div>
                              <small className="text-muted" style={{ fontSize: "0.78rem" }}>
                                {order.user.email || ""}
                              </small>
                            </div>
                          ) : (
                            <span className="text-muted">N/A</span>
                          )}
                        </td>

                        {/* Date */}
                        <td className="text-start text-secondary" style={{ fontSize: "0.82rem" }}>
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                            : "N/A"}
                        </td>

                        {/* Items Purchased */}
                        <td className="text-start">
                          {order.products && order.products.length > 0 ? (
                            order.products.map((item, i) => {
                              const product = item.product || {};
                              // product.pic = actual DB field; product_pic/product_name = fallbacks saved at order time
                              const imgUrl = product.pic || product.product_pic || item.product_pic || item.pic;
                              const prodName = product.product_name || item.product_name || "Unknown Product";
                              const qty = item.quantity || 1;
                              const price = item.price || product.price || 0;

                              return (
                                <div key={i} className="d-flex align-items-center gap-2 mb-2">
                                  {imgUrl ? (
                                    <img
                                      src={imgUrl}
                                      alt={prodName}
                                      className="so-prod-thumb"
                                      onError={(e) => {
                                        e.target.style.display = "none";
                                      }}
                                    />
                                  ) : (
                                    <div className="so-prod-thumb d-flex align-items-center justify-content-center" style={{background:"#f1f5f9"}}>
                                      <i className="bi bi-watch text-muted" style={{fontSize:"1.1rem"}}></i>
                                    </div>
                                  )}
                                  <div>
                                    <div className="fw-semibold text-dark" style={{ fontSize: "0.86rem", lineHeight: "1.25" }}>
                                      {prodName}
                                    </div>
                                    <small className="text-secondary" style={{ fontSize: "0.78rem" }}>
                                      Qty: {qty} x ₹{Number(price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                    </small>
                                  </div>
                                </div>
                              );
                            })
                          ) : (
                            <span className="text-muted" style={{ fontSize: "0.82rem" }}>N/A</span>
                          )}
                        </td>

                        {/* Total Amount */}
                        <td className="text-start fw-bold text-dark" style={{ fontSize: "0.95rem" }}>
                          ₹{Number(order.totalAmount || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </td>

                        {/* Payment */}
                        <td className="text-start">
                          <div className="fw-semibold text-dark mb-1" style={{ fontSize: "0.85rem" }}>
                            {order.paymentMethod || "COD"}
                          </div>
                        </td>

                        {/* Order Status */}
                        <td className="text-start">
                          <select
                            className="so-status-select"
                            value={order.orderStatus}
                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>

                        {/* Action */}
                        <td>
                          <div className="d-flex align-items-center justify-content-end">
                            <button
                              className="so-action-btn so-btn-del"
                              onClick={() => deleteOrder(order._id)}
                              title="Delete Order"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <AdminFooter />
      </main>
    </>
  );
}
