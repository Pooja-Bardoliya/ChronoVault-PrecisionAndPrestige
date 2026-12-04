import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    password: "",
    email: "",
    mobileno: "",
    cpassword: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  };

  const saveUser = async (e) => {
    e.preventDefault();
    if (user.username === "") {
      alert('Enter Username');
      return;
    }
    if (user.password === "") {
      alert('Enter Password');
      return;
    }
    if (user.password.length < 6 || user.password.length > 8) {
      alert('Password must be between 6-8')
    }
    if (user.cpassword === "") {
      alert('Enter Confirm Password');
      return;
    }
    if (user.password !== user.cpassword) {
      alert('Password and Confirm password must match');
      return;
    }
    if (user.email === "") {
      alert('Enter Email');
      return;
    }
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(user.email)) {

      alert("Please enter a valid email");
      return;
    }
    if (user.mobileno === "") {
      alert('Enter Mobile no');
      return;
    }
    if (user.mobileno.length !== 10) {
      alert('Mobile no must be 10 digit');
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/user", user);
      alert('Register Successfully!!!');
      navigate("/login");
    } catch (error) {
      alert('Something went wrong.');
    }
  }

  return (
    <div className="register-wrapper">
      <div className="register-container">
        {/* Banner Side (Left) */}
        <div className="register-cover-side">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop"
            alt="CHRONOVAULT Precision Timepiece"
          />
          <div className="register-overlay"></div>
          <div className="register-text-content">
            <span className="register-text-1">
              Complete miles of journey <br /> with one step
            </span>
            <span className="register-text-2">PRECISION & PRESTIGE</span>
          </div>
        </div>

        {/* Form Side (Right) */}
        <div className="register-form-side">
          {/* Logo Badge */}
          <div className="register-logo-badge">
            <span>C</span>
          </div>

          {/* Brand Header */}
          <h1 className="register-brand-title">
            CHR<img src="/img/blue_watch.svg" alt="watch" className="brand-watch-img" />NO<span className="brand-vault-text">VAULT</span>
          </h1>
          <p className="register-brand-subtitle">
            PRECISION & PRESTIGE
          </p>

          <form onSubmit={saveUser} className="register-form" noValidate>
            {/* Username Field */}
            <div className="register-field-group">
              <label className="register-field-label">USERNAME</label>
              <div className="register-input-box">
                <i className="fas fa-user-circle"></i>
                <input
                  type="text"
                  value={user.username}
                  onChange={handleChange}
                  name="username"
                  placeholder="Enter Username"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="register-field-group">
              <label className="register-field-label">EMAIL ADDRESS</label>
              <div className="register-input-box">
                <i className="fas fa-envelope"></i>
                <input
                  type="email"
                  value={user.email}
                  onChange={handleChange}
                  name="email"
                  placeholder="Enter Email"
                  required
                />
              </div>
            </div>

            {/* Password & Confirm Password Row */}
            <div className="register-field-row">
              <div className="register-field-group">
                <label className="register-field-label">PASSWORD</label>
                <div className="register-input-box">
                  <i className="fas fa-lock"></i>
                  <input
                    type="password"
                    value={user.password}
                    onChange={handleChange}
                    name="password"
                    placeholder="Password"
                    required
                  />
                </div>
              </div>

              <div className="register-field-group">
                <label className="register-field-label">CONFIRM PASSWORD</label>
                <div className="register-input-box">
                  <i className="fas fa-shield-alt"></i>
                  <input
                    type="password"
                    value={user.cpassword}
                    onChange={handleChange}
                    name="cpassword"
                    placeholder="Confirm"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Mobile Number Field */}
            <div className="register-field-group">
              <label className="register-field-label">MOBILE NUMBER</label>
              <div className="register-input-box">
                <i className="fas fa-phone-alt"></i>
                <input
                  type="number"
                  value={user.mobileno}
                  onChange={handleChange}
                  name="mobileno"
                  placeholder="Enter Mobile No."
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button type="submit" className="register-submit-btn">
              SIGN UP CONTINUE.. <i className="fas fa-lock btn-lock-icon"></i>
            </button>
          </form>

          {/* Login Switch */}
          <div className="register-switch-text">
            Already a member?{" "}
            <Link to="/login" className="register-login-link">
              Login Now
            </Link>
          </div>

          {/* Social Links */}
          <div className="register-social-icons">
            <a href="#youtube" className="social-icon-btn" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="#instagram" className="social-icon-btn" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#facebook" className="social-icon-btn" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
