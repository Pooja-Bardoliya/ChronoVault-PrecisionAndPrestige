import React from 'react';
import './Admin.css';

export default function AdminFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="admin-footer bg-white border-0 py-3 px-4 text-center text-muted small mt-auto" style={{ borderTop: "none" }}>
      <div className="container-fluid p-0" style={{ fontSize: "0.82rem", color: "#6b7280" }}>
        &copy; {currentYear} ChronoVault Precision & Prestige &mdash; Administration Control System.
      </div>
    </footer>
  );
}
