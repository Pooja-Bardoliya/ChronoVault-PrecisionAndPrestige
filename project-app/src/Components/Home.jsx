import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Home() {
    const [category, setCategory] = useState([]);
    const [product, setProduct] = useState([]);
    const navigate = useNavigate();

    const getCategory = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/category');
            setCategory(res.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };


    const getProduct = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/product');
            setProduct(res.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    useEffect(() => {
        getCategory();
        getProduct();
    }, []);

    const getUserId = () => {
        try {
            const storedUser = localStorage.getItem("user");
            if (storedUser) {
                const userObj = JSON.parse(storedUser);
                return userObj._id || userObj.id || null;
            }
            return localStorage.getItem("userId") || null;
        } catch (error) {
            console.error("Error reading user from localStorage:", error);
            return null;
        }
    };

    const handleAddToCart = async (productId) => {
        const userId = getUserId();

        if (!userId) {
            alert("Please log in to add items to your cart.");
            navigate('/login');
            return;
        }

        try {
            const response = await axios.post("http://localhost:5000/api/cart/add", {
                user: userId,
                product: productId,
                quantity: 1,
            });

            const data = response.data;

            if (response.status === 200 || response.status === 201 || data) {
                window.dispatchEvent(new Event("cartUpdated"));
                toast.success("Item added to cart successfully!", { autoClose: 1500 });
                setTimeout(() => navigate('/cart'), 1500);
            } else {
                alert(data?.message || "Could not add item to cart.");
            }
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert("Error connecting to server.");
        }
    };

    return (
        <div>
            <Header />

            {/* HERO BANNER (Pooja Photo Design) */}
            <section className="hero-banner mb-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-4 mb-lg-0 text-start">
                            <span className="hero-subtitle mb-2 d-block text-blue text-start">
                                <i className="bi bi-gem me-1 text-blue"></i> HERITAGE & PRECISION
                            </span>
                            <h1 className="hero-title fw-bold text-start">
                                Timeless  Elegance
                            </h1>
                            <p className="text-secondary lead mb-4 text-start">
                                Precision crafted for those who value every second. Discover the harmony of navy sophistication and light blue radiance.
                            </p>
                            <div className="d-flex flex-wrap gap-3 justify-content-start">
                                <Link to="/shop" className="btn btn-luxury-dark">
                                    SHOP NOW <i className="bi bi-arrow-right ms-2"></i>
                                </Link>
                                <Link to="/about" className="btn btn-luxury-outline">
                                    ABOUT US
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-6 text-center">
                            <img
                                src="/img/home_hero_luxury_light.jpg"
                                alt="ChronoVault Luxury Watch"
                                className="img-fluid rounded-4 shadow-lg"
                                style={{ maxHeight: "420px", width: "100%", objectFit: "cover" }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Embedded styles for cards */}
            <style>{`
                .category-hover-card {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                .category-hover-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 16px 30px rgba(11, 26, 51, 0.12) !important;
                }
                .category-hover-card:hover img {
                    transform: scale(1.08);
                }
            `}</style>

            {/* 2. Watch Categories Showcase (Pooja Design) */}
            <section className="py-5 bg-light my-5">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-end mb-4">
                        <div>
                            <span className="text-uppercase text-muted small fw-bold tracking-wider">Browse Collections</span>
                            <h2 className="mb-0 fs-3 font-heading fw-bold text-navy">Watch Categories</h2>
                        </div>
                        <Link to="/category" className="text-navy fw-bold text-uppercase small text-decoration-underline">
                            View All <i className="bi bi-arrow-right ms-1"></i>
                        </Link>
                    </div>

                    <div className="row g-4">
                        {category.slice(0, 4).map((c, key) => (
                            <div className="col-lg-3 col-md-6 col-6" key={c._id || key}>
                                <Link to={`/shop?category=${encodeURIComponent(c._id || c.category_name)}`} className="text-decoration-none">
                                    <div className="card border-0 rounded-3 shadow-sm overflow-hidden h-100 category-hover-card bg-white p-3 text-center">
                                        <div
                                            style={{ height: '140px', overflow: 'hidden' }}
                                            className="d-flex align-items-center justify-content-center mb-3"
                                        >
                                            <img
                                                className="img-fluid cat-img"
                                                src={c.category_pic || 'https://via.placeholder.com/300x200?text=Category'}
                                                alt={c.category_name}
                                                style={{ maxHeight: '140px', maxWidth: '100%', objectFit: 'contain', transition: 'transform 0.35s ease' }}
                                            />
                                        </div>
                                        <div className="category-title fw-bold text-dark mb-0" style={{ letterSpacing: '0.08em', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                                            {c.category_name}
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Featured Products Grid (Pooja Design) */}
            <section className="py-5 my-4">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="text-uppercase text-muted small fw-bold tracking-wider">Top Timepieces</span>
                        <h2 className="fs-2 font-heading fw-bold text-navy">Featured Products</h2>
                    </div>

                    <div className="row g-4">
                        {product.slice(0, 4).map((p, key) => {
                            const rawPrice = Number(p.price || p.product_price || 0);
                            const rawOldPrice = p.oldPrice ? Number(p.oldPrice) : null;
                            const discountVal = p.discount ? Number(p.discount) : (rawOldPrice && rawOldPrice > rawPrice ? Math.round(((rawOldPrice - rawPrice) / rawOldPrice) * 100) : (key === 0 ? 10 : key === 1 ? 35 : key === 2 ? 20 : 15));
                            const currentPrice = rawPrice > 0 ? rawPrice : (key === 0 ? 43200 : key === 1 ? 12000 : key === 2 ? 3600 : 11700);
                            const oldPrice = rawOldPrice || Math.round(currentPrice / (1 - (discountVal / 100)));

                            return (
                                <div className="col-lg-3 col-md-6 col-6" key={p._id || key}>
                                    <div className="product-card">
                                        <div className="img-wrapper">
                                            <span className="badge-discount">-{discountVal}% OFF</span>
                                            <Link to={`/productdetail/${p._id}`} className="d-flex align-items-center justify-content-center w-100 h-100">
                                                <img
                                                    src={p.product_pic || p.pic || 'https://via.placeholder.com/250x220?text=Product'}
                                                    alt={p.product_name || p.name}
                                                    className="img-fluid"
                                                />
                                            </Link>
                                        </div>

                                        <div className="card-body text-start">
                                            <div className="product-brand">{p.brand || (key === 0 || key === 1 ? 'CASIO' : key === 2 ? 'FOSSIL' : 'TITAN')}</div>
                                            <h3 className="product-name">
                                                <Link to={`/productdetail/${p._id}`} className="text-dark text-decoration-none">
                                                    {p.product_name || p.name}
                                                </Link>
                                            </h3>

                                            <div className="product-price-wrapper">
                                                <span className="price-current">
                                                    ₹{currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </span>
                                                {oldPrice > 0 && (
                                                    <span className="price-old">
                                                        ₹{oldPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </span>
                                                )}
                                            </div>

                                            <button onClick={() => handleAddToCart(p._id)} className="btn btn-add-cart text-center text-decoration-none d-block w-100">
                                                <i className="bi bi-bag me-1"></i> ADD TO CART
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center mt-5">
                        <Link to="/shop" className="btn btn-luxury-dark px-5">View All Products</Link>
                    </div>
                </div>
            </section>

            {/* 4. Luxury Craftsmanship Showcase (Pooja Design with Generated Image) */}
            <section className="py-5 bg-white my-5 border-top border-bottom">
                <div className="container py-4">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6 text-start">
                            <div className="pe-lg-4">
                                <span className="badge text-uppercase tracking-widest mb-3 px-3 py-2 fw-bold" style={{ background: '#ebf3fe', color: '#1e40af', border: '1px solid #d4e3fd' }}>
                                    <i className="bi bi-award me-2"></i> Uncompromising Elegance
                                </span>
                                <h2 className="font-heading display-5 fw-bold mb-4 text-navy" style={{ letterSpacing: '-0.5px' }}>
                                    The Art of Swiss <br /><span style={{ color: '#1e40af', fontStyle: 'italic' }}>Horology & Craft</span>
                                </h2>
                                <p className="lead mb-4 text-muted" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                                    Every timepiece at ChronoVault is an enduring symbol of prestige. Designed with sapphire crystal glass, hand-finished rotors, and precision mechanical movements built to last generations.
                                </p>

                                <div className="row g-4 mb-4">
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px', background: '#ffffff', border: '1px solid #1e40af', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                                                <i className="bi bi-cpu fs-5" style={{ color: '#1e40af' }}></i>
                                            </div>
                                            <div>
                                                <h6 className="mb-0 text-dark font-heading fw-bold">Swiss Precision</h6>
                                                <small className="text-muted">Certified COSC Movements</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px', background: '#ffffff', border: '1px solid #1e40af', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                                                <i className="bi bi-gem fs-5" style={{ color: '#1e40af' }}></i>
                                            </div>
                                            <div>
                                                <h6 className="mb-0 text-dark font-heading fw-bold">Sapphire Glass</h6>
                                                <small className="text-muted">Scratch-Resistant Crystal</small>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex flex-wrap gap-3 pt-2">
                                    <Link to="/about" className="btn btn-luxury-dark px-4 py-3 fw-bold">
                                        Discover Our Heritage <i className="bi bi-arrow-right ms-2"></i>
                                    </Link>
                                    <Link to="/contact" className="btn btn-luxury-outline px-4 py-3 fw-bold">
                                        Visit Boutique
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="rounded-4 overflow-hidden shadow-lg border bg-white">
                                <img
                                    src="/img/home2.png"
                                    alt="ChronoVault Watch Craftsmanship"
                                    className="w-100 d-block object-fit-cover"
                                    style={{ aspectRatio: '1 / 1' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Trust Badges (Pooja Design) */}
            <section className="py-5 bg-light my-4">
                <div className="container">
                    <div className="row g-0">
                        <div className="col-md-3 col-6">
                            <div className="feature-trust-box">
                                <div className="feature-trust-icon"><i className="bi bi-shield-check"></i></div>
                                <h6 className="mb-1 text-uppercase">100% Authentic</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-6">
                            <div className="feature-trust-box">
                                <div className="feature-trust-icon"><i className="bi bi-award"></i></div>
                                <h6 className="mb-1 text-uppercase">2-Year Warranty</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-6">
                            <div className="feature-trust-box">
                                <div className="feature-trust-icon"><i className="bi bi-airplane"></i></div>
                                <h6 className="mb-1 text-uppercase">Express Shipping</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-6">
                            <div className="feature-trust-box">
                                <div className="feature-trust-icon"><i className="bi bi-arrow-counterclockwise"></i></div>
                                <h6 className="mb-1 text-uppercase">30-Day Returns</h6>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
