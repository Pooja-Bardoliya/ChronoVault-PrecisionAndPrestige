import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import { toast } from 'react-toastify';

export default function Product() {
    const [product, setProduct] = useState([]);
    const [sortBy, setSortBy] = useState('best_selling');
    const navigate = useNavigate();

    const getProduct = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/product');
            setProduct(res.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    useEffect(() => {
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
            window.location.href = '/login';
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

    const queryParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const selectedCat = queryParams ? queryParams.get('category') : null;

    const filteredProducts = selectedCat
        ? product.filter((p) => {
            if (!p.category) return false;
            if (typeof p.category === 'object') {
                return (
                    p.category._id === selectedCat ||
                    (p.category.category_name && p.category.category_name.toLowerCase() === selectedCat.toLowerCase())
                );
            }
            return (
                p.category === selectedCat ||
                p.category.toString().toLowerCase() === selectedCat.toLowerCase()
            );
        })
        : product;

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        const priceA = Number(a.price || a.product_price || 0);
        const priceB = Number(b.price || b.product_price || 0);
        const nameA = (a.product_name || a.name || '').toLowerCase();
        const nameB = (b.product_name || b.name || '').toLowerCase();

        if (sortBy === 'price_low') return priceA - priceB;
        if (sortBy === 'price_high') return priceB - priceA;
        if (sortBy === 'name_asc') return nameA.localeCompare(nameB);
        if (sortBy === 'name_desc') return nameB.localeCompare(nameA);
        return 0;
    });

    return (
        <div>
            <Header />

            {/* 1. Page Header Banner */}
            <div className="shop-header-banner mb-5 text-center">
                <div className="container">
                    <h1 className="mb-1 fs-2 font-heading fw-bold text-navy">Explore Luxury Timepieces</h1>
                    <p className="text-muted small mb-0">Discover precision Swiss movements, classic dress watches, and luxury automatics.</p>
                </div>
            </div>

            {/* 2. Main Catalog Layout Container */}
            <div className="container pb-5">
                {/* Main Catalog Column */}
                <div className="w-100">
                    {/* Catalog Toolbar: Sort Options & Timepieces Count */}
                    <div className="p-3 bg-white rounded-3 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3 shadow-sm border">
                        <div className="d-flex align-items-center gap-2">
                            <span className="badge bg-light text-navy border px-3 py-2 fw-semibold rounded-2" style={{ fontSize: '0.84rem' }}>
                                <i className="bi bi-clock text-blue me-1"></i> {sortedProducts.length} Timepieces Available
                            </span>
                        </div>

                        <div className="d-flex align-items-center gap-2">
                            <span className="small font-nav fw-bold text-uppercase text-muted">Sort By:</span>
                            <select
                                className="form-select form-select-sm border text-dark rounded-2"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                style={{ fontSize: '0.84rem', cursor: 'pointer', width: 'auto' }}
                            >
                                <option value="best_selling">Best Selling</option>
                                <option value="price_low">Price: Low to High</option>
                                <option value="price_high">Price: High to Low</option>
                                <option value="name_asc">Name: A to Z</option>
                                <option value="name_desc">Name: Z to A</option>
                            </select>
                        </div>
                    </div>

                    {sortedProducts.length === 0 ? (
                        <div className="text-center py-5 bg-white rounded-3 shadow-sm border p-5">
                            <i className="bi bi-box-seam display-4 text-muted mb-3 d-block"></i>
                            <h4 className="font-heading fw-bold text-navy mb-2">No Timepieces Found</h4>
                            <p className="text-muted small mb-4">We couldn't find any products matching your current selection.</p>
                            <a href="/shop" className="btn btn-luxury-dark px-4 py-2 fw-bold">View All Products</a>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {sortedProducts.map((p, key) => {
                                const rawPrice = Number(p.price || p.product_price || 0);
                                const rawOldPrice = p.oldPrice ? Number(p.oldPrice) : null;
                                const discountVal = p.discount ? Number(p.discount) : (rawOldPrice && rawOldPrice > rawPrice ? Math.round(((rawOldPrice - rawPrice) / rawOldPrice) * 100) : (key % 3 === 0 ? 10 : key % 3 === 1 ? 25 : 15));
                                const currentPrice = rawPrice > 0 ? rawPrice : 490;
                                const oldPrice = rawOldPrice || Math.round(currentPrice / (1 - (discountVal / 100)));

                                return (
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-12" key={p._id || key}>
                                        <div className="product-card">
                                            <div className="img-wrapper">
                                                <span className="badge-discount">-{discountVal}% OFF</span>
                                                <a href={`/productdetail/${p._id}`} className="d-flex align-items-center justify-content-center w-100 h-100">
                                                    <img
                                                        src={p.product_pic || p.pic || 'https://via.placeholder.com/250x220?text=Product'}
                                                        alt={p.product_name || p.name}
                                                        className="img-fluid"
                                                    />
                                                </a>
                                            </div>

                                            <div className="card-body text-start">
                                                <div className="product-brand">{p.brand || 'CHRONOVAULT'}</div>
                                                <h3 className="product-name">
                                                    <a href={`/productdetail/${p._id}`} className="text-dark text-decoration-none">
                                                        {p.product_name || p.name}
                                                    </a>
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
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
}
