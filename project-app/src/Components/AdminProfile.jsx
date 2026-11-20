import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";

export default function AdminProfile() {
  const [formData, setFormData] = useState({
    username: "admin",
    accountRole: "Admin",
    fullName: "ChronoHub Admin",
    email: "admin@gmail.com",
    phone: "9878678910",
    address: "100 Radha Nagar , Surat Gujarat",
    city: "Surat",
    zip: "395001",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      alert("New password and confirm password do not match!");
      return;
    }
    setMessage("Profile settings updated successfully!");
    setTimeout(() => setMessage(""), 4000);
  };

  return (
    <>
      {/* Embedded Custom Styles matching Luxury Admin Theme */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Cinzel:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

        .ap-container {
            max-width: 1320px;
            margin: 0 auto;
            font-family: 'Inter', sans-serif;
            text-align: left !important;
        }

        .ap-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-top: 0.8rem;
            margin-bottom: 1.8rem;
            flex-wrap: wrap;
            gap: 1.2rem;
            text-align: left !important;
        }

        .ap-header-text {
            flex: 1;
            min-width: 280px;
            text-align: left !important;
        }

        .ap-title {
            font-family: 'Cormorant Garamond', 'Cinzel', serif;
            font-size: 2.3rem;
            font-weight: 700;
            color: #0b132a;
            margin: 0 0 0.35rem 0;
            letter-spacing: -0.5px;
            text-align: left !important;
        }

        .ap-subtitle {
            font-family: 'Inter', sans-serif;
            font-size: 0.92rem;
            color: #64748b;
            margin: 0;
            line-height: 1.5;
            max-width: 850px;
            text-align: left !important;
        }

        /* OVERVIEW STAT CARDS */
        .ap-stat-card {
            background: white;
            border-radius: 18px;
            box-shadow: 0 6px 20px rgba(10, 26, 47, 0.04);
            border: 1px solid #eef3f9;
            padding: 1.25rem 1.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            text-align: left !important;
            transition: all 0.25s ease;
        }

        .ap-stat-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(10, 26, 47, 0.08);
        }

        .ap-stat-label {
            font-size: 0.72rem;
            font-weight: 700;
            color: #64748b;
            letter-spacing: 0.8px;
            text-transform: uppercase;
            display: block;
            margin-bottom: 0.2rem;
        }

        .ap-stat-val {
            font-size: 1.15rem;
            font-weight: 700;
            color: #0b132a;
        }

        .ap-stat-icon {
            width: 46px;
            height: 46px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.3rem;
        }

        .ap-icon-navy {
            background: #f0f4f8;
            color: #0d1527;
        }

        .ap-icon-blue {
            background: #f0f7ff;
            color: #0284c7;
        }

        .ap-icon-green {
            background: #f0fdf4;
            color: #16a34a;
        }

        /* MAIN SECTION CARD */
        .ap-card {
            background: white;
            border-radius: 22px;
            box-shadow: 0 8px 24px rgba(10, 26, 47, 0.05);
            border: 1px solid #eef3f9;
            padding: 2.2rem 2.5rem;
            margin-bottom: 2rem;
            text-align: left !important;
        }

        .ap-badge {
            background: #f0f7ff;
            color: #0284c7;
            border: 1px solid #bae6fd;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.8px;
            padding: 0.4rem 0.85rem;
            border-radius: 30px;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            text-transform: uppercase;
            margin-bottom: 1.2rem;
        }

        .ap-label {
            font-size: 0.76rem;
            font-weight: 700;
            color: #475569;
            letter-spacing: 0.8px;
            text-transform: uppercase;
            margin-bottom: 0.45rem;
            display: block;
            text-align: left !important;
        }

        .ap-input {
            width: 100%;
            background: #f8fafc;
            border: 1.5px solid #cbd5e1;
            border-radius: 12px;
            font-size: 0.9rem;
            padding: 0.75rem 1rem;
            color: #0f172a;
            outline: none;
            transition: all 0.25s ease;
            font-weight: 400;
            text-align: left !important;
        }

        .ap-input:focus {
            background: #ffffff;
            border-color: #0d1527;
            box-shadow: 0 0 0 4px rgba(13, 21, 39, 0.08);
        }

        .ap-input-readonly {
            background: #f1f5f9;
            color: #64748b;
            border-color: #e2e8f0;
            cursor: not-allowed;
            font-weight: 600;
        }

        .ap-textarea {
            resize: vertical;
            min-height: 95px;
        }

        .ap-submit-btn {
            background: #0d1527;
            color: #ffffff;
            border: none;
            padding: 0.95rem 1.8rem;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 1.2px;
            text-transform: uppercase;
            transition: all 0.25s ease;
            width: 100%;
            box-shadow: 0 4px 14px rgba(13, 21, 39, 0.25);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
        }

        .ap-submit-btn:hover {
            background: #172442;
            color: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(13, 21, 39, 0.35);
        }

        .ap-info-box {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 1rem 1.2rem;
            font-size: 0.82rem;
            color: #64748b;
            line-height: 1.5;
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            margin-bottom: 1.5rem;
        }

        .ap-info-box i {
            color: #0284c7;
            font-size: 1.1rem;
            margin-top: 1px;
        }
      `}</style>

      <AdminSidebar />
      <main className="main-content p-0">
        <AdminNavbar title="ADMIN PROFILE" />
        <div className="ap-container px-4 py-2">
          {/* Luxury Header Banner */}
          <div className="ap-header">
            <div className="ap-header-text">
              <h2 className="ap-title">Administrator Profile</h2>
              <p className="ap-subtitle">
                Manage your administrative credentials, personal contact details, and account security preferences with precision.
              </p>
            </div>
          </div>

          {message && (
            <div className="alert alert-success alert-dismissible fade show mb-4 shadow-sm rounded-4" role="alert">
              <i className="bi bi-check-circle-fill me-2"></i> {message}
            </div>
          )}

          {/* Overview Cards Row */}
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="ap-stat-card">
                <div>
                  <span className="ap-stat-label">Account Role</span>
                  <div className="ap-stat-val">Admin</div>
                </div>
                <div className="ap-stat-icon ap-icon-navy">
                  <i className="bi bi-shield-lock-fill"></i>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="ap-stat-card">
                <div>
                  <span className="ap-stat-label">Username</span>
                  <div className="ap-stat-val">admin</div>
                </div>
                <div className="ap-stat-icon ap-icon-blue">
                  <i className="bi bi-person-fill"></i>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="ap-stat-card">
                <div>
                  <span className="ap-stat-label">Member Since</span>
                  <div className="ap-stat-val">Jul 31, 2026</div>
                </div>
                <div className="ap-stat-icon ap-icon-green">
                  <i className="bi bi-calendar-check-fill"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Main 2-Column Form Layout */}
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {/* Left Column: Personal Identity & Contact */}
              <div className="col-lg-7">
                <div className="ap-card h-100">
                  <span className="ap-badge">
                    <i className="bi bi-person-vcard-fill"></i> Personal Identity & Contact
                  </span>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="ap-label">USERNAME</label>
                      <input
                        type="text"
                        className="ap-input ap-input-readonly"
                        name="username"
                        value={formData.username}
                        readOnly
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="ap-label">ACCOUNT ROLE</label>
                      <input
                        type="text"
                        className="ap-input ap-input-readonly"
                        name="accountRole"
                        value={formData.accountRole}
                        readOnly
                      />
                    </div>

                    <div className="col-12">
                      <label className="ap-label">
                        FULL NAME <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="ap-input"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="ap-label">
                        EMAIL ADDRESS <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className="ap-input"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="ap-label">PHONE NUMBER</label>
                      <input
                        type="text"
                        className="ap-input"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-12">
                      <label className="ap-label">OFFICE / STREET ADDRESS</label>
                      <textarea
                        className="ap-input ap-textarea"
                        rows="3"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                      ></textarea>
                    </div>

                    <div className="col-md-6">
                      <label className="ap-label">CITY</label>
                      <input
                        type="text"
                        className="ap-input"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="ap-label">ZIP / POSTAL CODE</label>
                      <input
                        type="text"
                        className="ap-input"
                        name="zip"
                        value={formData.zip}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Account Security */}
              <div className="col-lg-5">
                <div className="ap-card h-100 d-flex flex-column">
                  <span className="ap-badge">
                    <i className="bi bi-shield-lock-fill"></i> Account Security
                  </span>

                  <div className="d-flex flex-column gap-3 flex-grow-1">
                    <div>
                      <label className="ap-label">NEW PASSWORD</label>
                      <input
                        type="password"
                        className="ap-input"
                        name="newPassword"
                        placeholder="Leave blank to keep current"
                        value={formData.newPassword}
                        onChange={handleChange}
                      />
                    </div>

                    <div>
                      <label className="ap-label">CONFIRM NEW PASSWORD</label>
                      <input
                        type="password"
                        className="ap-input"
                        name="confirmPassword"
                        placeholder="Repeat new password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="ap-info-box">
                      <i className="bi bi-info-circle-fill"></i>
                      <span>
                        Password must be at least 6 characters long. Leave password fields blank if you do not wish to update your current security password.
                      </span>
                    </div>

                    <div className="mt-auto pt-3">
                      <button type="submit" className="ap-submit-btn">
                        <i className="bi bi-check-lg"></i> UPDATE PROFILE SETTINGS
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>

        <AdminFooter />
      </main>
    </>
  );
}
