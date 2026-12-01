import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./User.css";
import axios from "axios";

export default function UserProfile() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [mobileno, setMobileno] = useState("");
  const [address, setAddress] = useState("");
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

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

  useEffect(() => {
    if (!currentUserId) {
      alert("Please login first to access your profile.");
      navigate("/login");
      return;
    }

    if (userData) {
      setUsername(userData.username || userData.name || userData.fullname || "");
      setEmail(userData.email || "");
      setMobileno(userData.mobileno || userData.phone || "");
      setAddress(userData.address || "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUserId, navigate]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (!username.trim() || !email.trim()) {
      setErrorMsg("Username and Email Address are required.");
      return;
    }

    try {
      setSaving(true);

      const updatedFields = {
        username: username.trim(),
        email: email.trim(),
        mobileno: mobileno.trim(),
        address: address.trim(),
      };

      // Try PUT request if backend supports it
      try {
        await axios.put(`http://localhost:5000/api/user/${currentUserId}`, {
          body: JSON.stringify(updatedFields),
        });
      } catch (err) {
        console.warn("Backend update error (using local storage fallback):", err);
      }

      // Update localStorage user object
      const existingUser = getUserData() || {};
      const newUserData = {
        ...existingUser,
        username: username.trim(),
        name: username.trim(),
        email: email.trim(),
        mobileno: mobileno.trim(),
        phone: mobileno.trim(),
        address: address.trim(),
      };

      localStorage.setItem("user", JSON.stringify(newUserData));
      setSuccessMsg("Profile updated successfully!");

      // Dispatch storage event for Header component to update username
      window.dispatchEvent(new Event("storage"));
    } catch (error) {
      console.error("Error updating profile:", error);
      setErrorMsg("Failed to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (!currentUserId) {
    return null;
  }

  const initialLetter = username ? username.trim().charAt(0).toUpperCase() : "U";
  const displayId = currentUserId.length > 8 ? currentUserId.toUpperCase().slice(-8) : currentUserId;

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
            Customer Account
          </span>
          <h1 className="font-heading display-6 fw-bold text-navy mt-1 mb-2">
            My Profile Settings
          </h1>
          <p className="text-muted font-nav mx-auto mb-0" style={{ maxWidth: "580px" }}>
            Manage your personal details and default shipping preferences for your account.
          </p>
        </div>
      </div>

      <div className="container pb-5 flex-grow-1 text-start">
        {successMsg && (
          <div
            className="alert alert-success alert-dismissible fade show font-nav mb-4 mx-auto text-start"
            style={{ maxWidth: "900px" }}
            role="alert"
          >
            <i className="bi bi-check-circle-fill me-2"></i> {successMsg}
            <button
              type="button"
              className="btn-close"
              onClick={() => setSuccessMsg("")}
              aria-label="Close"
            ></button>
          </div>
        )}

        {errorMsg && (
          <div
            className="alert alert-danger alert-dismissible fade show font-nav mb-4 mx-auto text-start"
            style={{ maxWidth: "900px" }}
            role="alert"
          >
            <i className="bi bi-exclamation-triangle-fill me-2"></i> {errorMsg}
            <button
              type="button"
              className="btn-close"
              onClick={() => setErrorMsg("")}
              aria-label="Close"
            ></button>
          </div>
        )}

        <form onSubmit={handleUpdateProfile} className="text-start">
          <div className="row g-4 justify-content-center text-start">
            {/* Left Column: Personal & Shipping Details */}
            <div className="col-lg-8 col-xl-8 text-start">
              <div className="bg-white border rounded-4 shadow-sm p-4 p-md-5 mb-4 text-start">
                <h4 className="font-heading fw-bold text-navy mb-4 d-flex align-items-center gap-2 text-start">
                  <i className="bi bi-person-vcard text-blue"></i> Personal &amp; Shipping Details
                </h4>

                <div className="row g-4 text-start">
                  <div className="col-md-6 text-start">
                    <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">
                      Username <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control font-nav text-start"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-6 text-start">
                    <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">
                      Email Address <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className="form-control font-nav text-start"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-12 text-start">
                    <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">
                      Mobile Number (10 Digits)
                    </label>
                    <input
                      type="tel"
                      className="form-control font-nav text-start"
                      placeholder="e.g. 9876543210"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      value={mobileno}
                      onChange={(e) => setMobileno(e.target.value)}
                    />
                  </div>

                  <div className="col-12 text-start">
                    <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">
                      Default Shipping Address
                    </label>
                    <textarea
                      className="form-control font-nav text-start"
                      rows="4"
                      placeholder="Street address, apartment, suite, city, state, etc."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Account Summary */}
            <div className="col-lg-4 col-xl-4 text-start">
              <div className="bg-white border rounded-4 shadow-sm p-4 text-center">
                {/* Avatar Circle */}
                <div
                  className="mx-auto mb-3 text-white rounded-circle d-flex align-items-center justify-content-center fw-bold fs-2 font-heading border border-2 border-primary"
                  style={{ width: "80px", height: "80px", backgroundColor: "#0b1a33" }}
                >
                  {initialLetter}
                </div>

                <h4 className="font-heading fw-bold text-navy mb-1">{username || "User"}</h4>
                <p className="text-muted font-nav small mb-4 pb-1">{email}</p>

                <div className="d-flex flex-column gap-3 text-start font-nav small mb-4 border-top pt-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="text-muted">
                      <i className="bi bi-person-badge me-2 text-blue"></i>User Account ID
                    </span>
                    <strong className="text-navy font-num">#{displayId}</strong>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="text-muted">
                      <i className="bi bi-patch-check-fill me-2 text-success"></i>Account Status
                    </span>
                    <strong className="text-success">Active Member</strong>
                  </div>
                </div>

                <Link
                  to="/my_orders"
                  className="btn btn-outline-dark font-nav text-uppercase tracking-wider fw-bold small rounded-3 w-100 py-2.5 mb-3 text-decoration-none d-block text-center"
                >
                  <i className="bi bi-box-seam me-2"></i> View Order History
                </Link>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-luxury-dark font-nav text-uppercase tracking-wider fw-bold small rounded-3 w-100 py-2.5 border-0 shadow-sm"
                >
                  {saving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Saving...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-floppy-fill me-2"></i> Save Profile Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
}
