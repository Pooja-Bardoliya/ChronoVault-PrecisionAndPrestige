import React, { useEffect, useState } from "react";
import "./Admin.css";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import axios from "axios";

export default function AdminHome() {
  // ==============================
  // STATES
  // ==============================

  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hours = currentTime.getHours();
    if (hours < 12) return "GOOD MORNING,";
    if (hours < 18) return "GOOD AFTERNOON,";
    return "GOOD EVENING,";
  };

  const formatRevenue = (amount) => {
    return "₹" + Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // ==============================
  // GET USERS
  // ==============================

  const getUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/user"
      );

      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]);
    }
  };

  // ==============================
  // GET CATEGORIES
  // ==============================

  const getCategories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/category"
      );

      setCategories(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.error(
        "Error fetching categories:",
        error
      );

      setCategories([]);
    }
  };

  // ==============================
  // GET PRODUCTS
  // ==============================

  const getProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/product"
      );

      setProducts(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.error(
        "Error fetching products:",
        error
      );

      setProducts([]);
    }
  };

  // ==============================
  // GET ORDERS
  // ==============================

  const getOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/order"
      );

      setOrders(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.error(
        "Error fetching orders:",
        error
      );

      setOrders([]);
    }
  };

  // ==============================
  // FETCH ALL DASHBOARD DATA
  // ==============================

  const fetchDashboardData = async () => {
    setLoading(true);

    try {
      await Promise.all([
        getUsers(),
        getCategories(),
        getProducts(),
        getOrders(),
      ]);
    } catch (error) {
      console.error(
        "Dashboard loading error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // USE EFFECT
  // ==============================

  useEffect(() => {
    fetchDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ==============================
  // REVENUE
  // ==============================

  const getOrderAmount = (order) => {
    return Number(
      order.totalAmount ||
      order.total_amount ||
      order.amount ||
      order.price ||
      order.grandTotal ||
      order.total ||
      0
    );
  };

  const revenue = orders.reduce(
    (total, order) =>
      total + getOrderAmount(order),
    0
  );

  return (
    <>


      <div className="dashboard-page">

        {/* SIDEBAR */}
        <AdminSidebar />

        <div className="dashboard-main">

          {/* NAVBAR */}
          <AdminNavbar />

          <div className="dashboard-content">

            {/* HEADER */}
            <div className="exec-dashboard-header">
              <h1 className="exec-dashboard-title">Executive Dashboard</h1>
              <p className="exec-dashboard-subtitle">
                Live sales performance, active catalog items, and order metrics.
              </p>
            </div>

            {/* 2-COLUMN DASHBOARD GRID */}
            <div className="exec-dashboard-grid">

              {/* LEFT COLUMN */}
              <div className="exec-column">

                {/* 1. WELCOME CARD */}
                <div className="exec-card exec-welcome-card">
                  <div className="exec-welcome-top">
                    <div>
                      <div className="exec-welcome-greeting">{getGreeting()}</div>
                      <h2 className="exec-welcome-name">ChronoVault Admin!</h2>
                    </div>
                    <div className="exec-welcome-graphic">
                      <i className="bi bi-person-badge"></i>
                    </div>
                  </div>

                  <div className="exec-welcome-bottom">
                    <div className="exec-welcome-time-item">
                      <i className="bi bi-calendar3"></i>
                      <span>
                        {currentTime.toLocaleDateString("en-US", {
                          month: "short",
                          day: "2-digit",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="exec-welcome-time-item">
                      <i className="bi bi-clock"></i>
                      <span>
                        {currentTime.toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                          hour12: true,
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. REVENUE CARD */}
                <div className="exec-card">
                  <div className="exec-card-header">
                    <span className="exec-card-label">REVENUE</span>
                    <div className="exec-card-icon-box gold">
                      <i className="bi bi-currency-rupee"></i>
                    </div>
                  </div>

                  <h2 className="exec-card-value">
                    {loading ? "--" : formatRevenue(revenue)}
                  </h2>

                  <i className="bi bi-currency-rupee exec-card-watermark text-warning"></i>
                </div>

                {/* 3. CUSTOMERS CARD */}
                <div className="exec-card">
                  <div className="exec-card-header">
                    <span className="exec-card-label">CUSTOMERS</span>
                    <div className="exec-card-icon-box orange">
                      <i className="bi bi-people-fill"></i>
                    </div>
                  </div>

                  <h2 className="exec-card-value">
                    {loading ? "--" : users.length}
                  </h2>

                  <i className="bi bi-people-fill exec-card-watermark text-warning"></i>
                </div>

              </div>

              {/* RIGHT COLUMN */}
              <div className="exec-column">

                {/* 1. ORDERS CARD */}
                <div className="exec-card">
                  <div className="exec-card-header">
                    <span className="exec-card-label">ORDERS</span>
                    <div className="exec-card-icon-box green">
                      <i className="bi bi-bag-check-fill"></i>
                    </div>
                  </div>

                  <h2 className="exec-card-value">
                    {loading ? "--" : orders.length}
                  </h2>

                  <i className="bi bi-bag-check-fill exec-card-watermark text-success"></i>
                </div>

                {/* 2. PRODUCTS CARD */}
                <div className="exec-card">
                  <div className="exec-card-header">
                    <span className="exec-card-label">PRODUCTS</span>
                    <div className="exec-card-icon-box purple">
                      <i className="bi bi-box-seam-fill"></i>
                    </div>
                  </div>

                  <h2 className="exec-card-value">
                    {loading ? "--" : products.length}
                  </h2>

                  <i className="bi bi-box-seam-fill exec-card-watermark text-primary"></i>
                </div>

                {/* 3. CATEGORIES CARD */}
                <div className="exec-card">
                  <div className="exec-card-header">
                    <span className="exec-card-label">CATEGORIES</span>
                    <div className="exec-card-icon-box blue">
                      <i className="bi bi-layers-fill"></i>
                    </div>
                  </div>

                  <h2 className="exec-card-value">
                    {loading ? "--" : categories.length}
                  </h2>

                  <i className="bi bi-layers-fill exec-card-watermark text-info"></i>
                </div>

              </div>

            </div>

          </div>

          {/* FOOTER */}

          <div className="dashboard-footer">
            <AdminFooter />
          </div>

        </div>

        {/* LOADING */}

        {loading && (

          <div className="dashboard-loading">

            <div className="dashboard-loader"></div>

            <span>
              Loading dashboard...
            </span>

          </div>

        )}

      </div>
    </>
  );
}
