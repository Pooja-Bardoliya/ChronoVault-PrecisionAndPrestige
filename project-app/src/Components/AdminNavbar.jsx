import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

export default function AdminNavbar({ title = "DASHBOARD" }) {
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".admin-user-dropdown-container")) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  return (
    <header className="admin-top-header bg-white px-3 px-md-4 d-flex justify-content-between align-items-center">
      {/* Left Side: Page Title (no icon) */}
      <div className="d-flex align-items-center gap-3">
        <span
          className="fw-bold text-uppercase text-secondary small mb-0"
          style={{ letterSpacing: "0.12em", fontSize: "0.85rem" }}
        >
          {title}
        </span>
      </div>

      {/* Right Side: Admin Avatar Dropdown */}
      <div className="d-flex align-items-center gap-3">
        {/* Admin Avatar Dropdown */}
        <div className="dropdown position-relative admin-user-dropdown-container">
          <button
            type="button"
            className="btn p-0 border-0 bg-transparent no-caret d-flex align-items-center"
            onClick={() => setShowDropdown((prev) => !prev)}
            title="Admin Profile"
          >
            <div
              className="admin-avatar-btn d-flex align-items-center justify-content-center rounded-circle text-white shadow-sm"
              style={{
                width: "38px",
                height: "38px",
                backgroundColor: "#0b1a33",
                border: "1.5px solid #1e40af",
              }}
            >
              <i className="bi bi-person-gear" style={{ fontSize: "1rem", color: "#ffffff" }}></i>
            </div>
          </button>

          {showDropdown && (
            <ul
              className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3 mt-2 show"
              style={{
                minWidth: "210px",
                right: 0,
                left: "auto",
                position: "absolute",
                zIndex: 1060,
                display: "block",
              }}
            >
              <li className="px-3 py-2 border-bottom bg-light">
                <span className="d-block fw-bold text-navy small">Administrator</span>
                <small className="text-muted" style={{ fontSize: "0.75rem" }}>
                  <i className="bi bi-shield-check text-success me-1"></i> Admin System
                </small>
              </li>
              <li>
                <Link className="dropdown-item py-2 small font-nav" to="/adminprofile" onClick={() => setShowDropdown(false)}>
                  <i className="bi bi-person-badge me-2 text-secondary"></i> My Profile
                </Link>
              </li>
              <li>
                <Link
                  className="dropdown-item py-2 small font-nav"
                  to="/home"
                  onClick={() => setShowDropdown(false)}
                >
                  <i className="bi bi-shop me-2 text-primary"></i> View Storefront
                </Link>
              </li>
              <li>
                <hr className="dropdown-divider my-1" />
              </li>
              <li>
                <Link className="dropdown-item py-2 small text-danger font-nav" to="/login" onClick={() => setShowDropdown(false)}>
                  <i className="bi bi-power me-2"></i> Logout
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
