import React, { useState } from "react";
import "./login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [username, setUsername] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    // Email validation
    if (user.email.trim() === "") {
      setError("Please enter your email address");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(user.email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    // Password validation
    if (user.password === "") {
      setError("Please enter your password");
      return;
    }

    if (user.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if(user.email==="admin@gmail.com" && user.password==="admin123"){
      window.location.href='/admin';
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/user/login",
        {
          email: user.email.trim(),
          password: user.password,
        }
      );

      if (response.data.success) {
        // Store user data
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        // Set username
        setUsername(response.data.user.username);

        // Show success message
        setShowSuccess(true);
      } else {
        setError(response.data.message || "Login failed");
      }
    } catch (error) {
      console.log(error);

      if (error.response) {
        setError(
          error.response.data.message ||
            "Invalid email or password"
        );
      } else {
        setError(
          "Unable to connect with server. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const continueToHome = () => {
    setShowSuccess(false);
    navigate("/");
  };

  const forgotPassword = () => {
    alert("Forgot password feature coming soon.");
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">

        {/* Form Side (Left) */}
        <div className="login-form-side">

          {/* Logo Badge */}
          <div className="login-logo-badge">
            <span>C</span>
          </div>

          {/* Brand Header */}
          <h1 className="login-brand-title">
            CHR<img src="/img/blue_watch.svg" alt="watch" className="brand-watch-img" />NO<span className="brand-vault-text">VAULT</span>
          </h1>

          <p className="login-brand-subtitle">
            PRECISION & PRESTIGE
          </p>

          <form
            onSubmit={handleLogin}
            className="login-form"
          >

            {/* Email Field */}
            <div className="login-field-group">
              <label className="login-field-label">
                EMAIL ADDRESS
              </label>

              <div className="login-input-box">
                <i className="fas fa-envelope"></i>

                <input
                  type="email"
                  value={user.email}
                  onChange={handleChange}
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="login-field-group">
              <label className="login-field-label">
                PASSWORD
              </label>

              <div className="login-input-box">
                <i className="fas fa-lock"></i>

                <input
                  type={showPassword ? "text" : "password"}
                  value={user.password}
                  onChange={handleChange}
                  name="password"
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  <i
                    className={
                      showPassword
                        ? "fas fa-eye-slash"
                        : "fas fa-eye"
                    }
                  ></i>
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            {/* Forgot Password */}
            <div className="forgot-password">
              <button
                type="button"
                onClick={forgotPassword}
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? (
                "LOGGING IN..."
              ) : (
                <>
                  LOGIN TO CONTINUE
                  <i className="fas fa-arrow-right btn-lock-icon"></i>
                </>
              )}
            </button>

          </form>

          {/* Register Switch */}
          <div className="login-switch-text">
            Don't have an account?{" "}

            <a
              href="/register"
              className="login-register-link"
            >
              Register Now
            </a>
          </div>

          {/* Social Links */}
          <div className="login-social-icons">

            <a
              href="#youtube"
              className="social-icon-btn"
              aria-label="YouTube"
            >
              <i className="fab fa-youtube"></i>
            </a>

            <a
              href="#instagram"
              className="social-icon-btn"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>

            <a
              href="#facebook"
              className="social-icon-btn"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </a>

          </div>
        </div>

        {/* Banner Side (Right) */}
        <div className="login-cover-side">

          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
            alt="CHRONOVAULT Luxury Timepiece"
          />

          <div className="login-overlay"></div>

          <div className="login-text-content">

            <span className="login-text-1">
              Timeless Elegance & <br />
              Exceptional Craftsmanship
            </span>

            <span className="login-text-2">
              PRECISION & PRESTIGE
            </span>

          </div>
        </div>

      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="success-popup">

          <div className="success-content">

            <div className="success-icon">
              ✓
            </div>

            <h2>
              Login Successful!
            </h2>

            <p>
              Welcome back, {username}
            </p>

            <button
              onClick={continueToHome}
              className="continue-btn"
            >
              Continue
            </button>

          </div>

        </div>
      )}
    </div>
  );
};

export default Login;
