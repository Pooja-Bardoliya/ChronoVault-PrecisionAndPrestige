import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Admin.css";

export default function AdminSidebar() {
  const location = useLocation();
  const path = location.pathname.toLowerCase();

  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem("chronovault_sidebar_collapsed") === "true";
  });

  const isDashboardActive = path === "/dashboard" || path === "/admin";
  const isProductsActive = path.includes("product") || path.includes("showproduct") || path.includes("addproduct") || path.includes("editproduct");
  const isCategoryActive = path.includes("category") || path.includes("showcategory") || path.includes("addcategory") || path.includes("editcategory");
  const isOrdersActive = path.includes("order") || path === "/showorder";
  const isProfileActive = path === "/adminprofile";
  const isCustomersActive = path === "/showuser" || path.includes("showuser");

  const [watchesOpen, setWatchesOpen] = useState(isProductsActive);
  const [categoryOpen, setCategoryOpen] = useState(isCategoryActive);

  useEffect(() => {
    if (localStorage.getItem("chronovault_sidebar_collapsed") === "true") {
      document.documentElement.classList.add("sidebar-collapsed");
      document.body.classList.add("sidebar-collapsed");
    }
  }, []);

  const toggleSidebar = () => {
    document.documentElement.classList.toggle("sidebar-collapsed");
    document.body.classList.toggle("sidebar-collapsed");
    const collapsed = document.documentElement.classList.contains("sidebar-collapsed");
    setIsCollapsed(collapsed);
    localStorage.setItem("chronovault_sidebar_collapsed", collapsed ? "true" : "false");
  };

  const toggleWatches = (e) => {
    e.preventDefault();
    setWatchesOpen((prev) => !prev);
  };

  const toggleCategory = (e) => {
    e.preventDefault();
    setCategoryOpen((prev) => !prev);
  };

  return (
    <>
      <aside className="sidebar admin-sidebar" id="sidebar">
        {/* Brand Logo Header */}
        <div className="sidebar-brand text-center d-flex align-items-center justify-content-between px-3">
          <Link to="/dashboard" className="brand-logo text-decoration-none" style={{ whiteSpace: "nowrap", fontSize: "1.55rem" }}>
            <span className="brand-full">
              CHR
              <img
                src="/img/blue_watch.svg"
                className="watch-o-letter"
                alt="O"
                style={{
                  height: "1.08em",
                  width: "auto",
                  verticalAlign: "-0.15em",
                  margin: "0 2px 0 1px",
                }}
              />
              NO<span className="brand-blue">VAULT</span>
            </span>
            <span className="brand-mini d-none">
              <img
                src="/img/blue_watch.svg"
                className="watch-o-letter"
                alt="O"
                style={{
                  height: "1.3em",
                  width: "auto",
                }}
              />
            </span>
          </Link>
          <button
            type="button"
            onClick={toggleSidebar}
            className="btn p-0 border-0 bg-transparent text-secondary shadow-none d-none d-md-inline-block ms-auto"
            title="Toggle Sidebar Navigation"
          >
            <i
              className={`bi ${
                isCollapsed ? "bi-chevron-right" : "bi-chevron-left"
              } text-navy`}
              style={{ fontSize: "1.1rem" }}
            ></i>
          </button>
        </div>

        {/* Navigation */}
        <nav className="nav flex-column py-2 admin-nav-menu text-start">
          {/* GENERAL CATEGORY */}
          <div className="sidebar-category-title text-start">GENERAL</div>

          {/* Dashboard */}
          <Link
            to="/dashboard"
            className={`nav-link-custom ${isDashboardActive ? "active" : ""}`}
          >
            <i className="bi bi-grid-1x2-fill"></i>
            <span>Dashboard</span>
          </Link>

          {/* Watches Submenu */}
          <div className="nav-item-dropdown">
            <a
              href="#watches"
              className={`nav-link-custom dropdown-toggle-custom ${
                isProductsActive ? "active" : ""
              }`}
              onClick={toggleWatches}
            >
              <i className="bi bi-watch"></i>
              <span>Products</span>
              <i className={`bi bi-chevron-${watchesOpen ? "down" : "right"} chevron-icon ms-auto`}></i>
            </a>
            {watchesOpen && (
              <div className="sidebar-submenu show">
                <Link
                  to="/showproduct"
                  className={`submenu-link ${path === "/showproduct" ? "active" : ""}`}
                >
                  <i className="bi bi-eye"></i> <span>All Products</span>
                </Link>
                <Link
                  to="/addproduct"
                  className={`submenu-link ${path === "/addproduct" ? "active" : ""}`}
                >
                  <i className="bi bi-plus-circle"></i> <span>Add Product</span>
                </Link>
              </div>
            )}
          </div>

          {/* Category Submenu */}
          <div className="nav-item-dropdown">
            <a
              href="#category"
              className={`nav-link-custom dropdown-toggle-custom ${
                isCategoryActive ? "active" : ""
              }`}
              onClick={toggleCategory}
            >
              <i className="bi bi-tags"></i>
              <span>Category</span>
              <i className={`bi bi-chevron-${categoryOpen ? "down" : "right"} chevron-icon ms-auto`}></i>
            </a>
            {categoryOpen && (
              <div className="sidebar-submenu show">
                <Link
                  to="/showcategory"
                  className={`submenu-link ${path === "/showcategory" ? "active" : ""}`}
                >
                  <i className="bi bi-eye"></i> <span>All Categories</span>
                </Link>
                <Link
                  to="/addcategory"
                  className={`submenu-link ${path === "/addcategory" ? "active" : ""}`}
                >
                  <i className="bi bi-plus-circle"></i> <span>Add Category</span>
                </Link>
              </div>
            )}
          </div>

          {/* Orders */}
          <Link
            to="/showorder"
            className={`nav-link-custom ${isOrdersActive ? "active" : ""}`}
          >
            <i className="bi bi-cart-check"></i>
            <span>Orders</span>
          </Link>

          {/* USERS CATEGORY */}
          <div className="sidebar-category-title text-start mt-3">USERS</div>

          {/* Admin Profile */}
          <Link
            to="/adminprofile"
            className={`nav-link-custom ${isProfileActive ? "active" : ""}`}
          >
            <i className="bi bi-person-badge"></i>
            <span>Profile</span>
          </Link>

          {/* Customers */}
          <Link
            to="/showuser"
            className={`nav-link-custom ${isCustomersActive ? "active" : ""}`}
          >
            <i className="bi bi-people"></i>
            <span>Customers</span>
          </Link>

          {/* STOREFRONT & SYSTEM */}
          <div className="sidebar-category-title text-start mt-3">SYSTEM</div>

          <Link to="/home" className="nav-link-custom">
            <i className="bi bi-shop text-blue"></i>
            <span>View Storefront</span>
          </Link>

          <Link to="/login" className="nav-link-custom logout-link text-danger">
            <i className="bi bi-box-arrow-right text-danger"></i>
            <span>Logout</span>
          </Link>
        </nav>
      </aside>
    </>
  );
}
