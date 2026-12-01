import React from 'react';
import './User.css';

export default function Footer() {
    return (
        <footer className="main-footer">
            <div className="container">

                <div className="row g-4 pb-5">

                    {/* Brand Overview */}
                    <div className="col-lg-4 col-md-6">
                        <a href="/" className="brand-logo text-decoration-none d-inline-block mb-3">
                            <span className="brand-text">
                                CHR<img src="/img/blue_watch.svg" className="watch-o-letter" alt="O" />NO<span className="brand-blue">VAULT</span>
                            </span>
                        </a>
                        <p className="text-muted small pe-lg-4">
                            Curators of fine luxury timepieces, mechanical watchmaking, and precision chronographs. Engineered for timeless distinction and crafted to perfection.
                        </p>
                        <div className="d-flex gap-3 mt-3">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube"><i className="bi bi-youtube"></i></a>
                        </div>
                    </div>

                    {/* Quick Collections */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="footer-heading">Collections</h6>
                        <ul className="footer-links">
                            <li><a href="/shop">Men's Watches</a></li>
                            <li><a href="/shop">Women's Collection</a></li>
                            <li><a href="/shop">Smart Watches</a></li>
                            <li><a href="/shop">Luxury Automatics</a></li>
                            <li><a href="/category">Shop by Category</a></li>
                        </ul>
                    </div>

                    {/* Client Services */}
                    <div className="col-lg-3 col-md-6">
                        <h6 className="footer-heading">Client Services</h6>
                        <ul className="footer-links">
                            <li><a href="/my_orders">Order Tracking & History</a></li>
                            <li><a href="/my_orders">My Account</a></li>
                            <li><a href="/contact">Store & Boutique Locator</a></li>
                            <li><a href="/about">Heritage & Authenticity</a></li>
                            <li><a href="/contact">Warranty & Care Guide</a></li>
                        </ul>
                    </div>

                    {/* Boutique Info */}
                    <div className="col-lg-3 col-md-6">
                        <h6 className="footer-heading">ChronoVault Boutique</h6>
                        <p className="text-muted small mb-2">
                            <i className="bi bi-geo-alt me-2 text-dark"></i> 101, Luxury Avenue, Vesu<br />Surat, Gujarat 395007
                        </p>
                        <p className="text-muted small mb-2">
                            <i className="bi bi-telephone me-2 text-dark"></i> +91 80000 55555
                        </p>
                        <p className="text-muted small mb-0">
                            <i className="bi bi-envelope me-2 text-dark"></i> concierge@chronovault.com
                        </p>
                    </div>

                </div>

                {/* Sub-footer copyright & payment badges */}
                <div className="row pt-4 border-top align-items-center">
                    <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                        <p className="text-muted small mb-0">&copy; {new Date().getFullYear()} ChronoVault Precision & Prestige Inc. All rights reserved.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <div className="d-inline-flex gap-3 text-muted fs-4 align-items-center">
                            <i className="bi bi-credit-card-2-front" title="Visa"></i>
                            <i className="bi bi-credit-card" title="Mastercard"></i>
                            <i className="bi bi-wallet2" title="Apple Pay"></i>
                            <i className="bi bi-paypal" title="PayPal"></i>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
}
