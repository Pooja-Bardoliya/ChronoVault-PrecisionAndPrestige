import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import './User.css';
import { toast } from 'react-toastify';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [addingId, setAddingId] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');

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

    const handleAddToCart = async (item) => {
        const userId = getUserId();

        if (!userId) {
            alert("Please log in to add items to your cart.");
            window.location.href = '/login';
            return;
        }

        setAddingId(item._id || id);
        try {
            const response = await axios.post("http://localhost:5000/api/cart/add", {
                user: userId,
                product: id,
                quantity: qty,
            });

            if (response.status === 200 || response.status === 201 || response.data) {
                window.dispatchEvent(new Event("cartUpdated"));
                toast.success(`"${item.product_name || item.name}" added to cart!`, { autoClose: 1500 });
                setTimeout(() => navigate('/cart'), 1500);
            } else {
                alert(response.data.message || "Could not add item to cart.");
            }
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert("Error connecting to server.");
        } finally {
            setAddingId(null);
        }
    };

    const [product, setProduct] = useState({
        product_name: '',
        category: '',
        gender: '',
        brand: '',
        price: '',
        discount: '',
        stock: '',
        movement: '',
        descrip: '',
        pic: '',
        bestseller: '',
        water_resist: '',
        dial_color: '',
        strap_material: '',
        strap_color: '',
        case_size: ''
    });

    const [qty, setQty] = useState(1);
    const [categories, setCategories] = useState([]);

    const getProduct = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/product/${id}`);
            setProduct(res.data || {});
        } catch (error) {
            console.error('Error fetching product detail:', error);
        }
    };

    const getCategories = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/category');
            setCategories(Array.isArray(res.data) ? res.data : []);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        getProduct();
        getCategories();
        getUserId();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    // Calculate discounted price
    const origPrice = Number(product.price || product.product_price) || 0;
    const discPercent = Number(product.discount) || 0;
    const finalPrice = discPercent > 0 ? Math.round(origPrice - (origPrice * discPercent) / 100) : origPrice;
    const isOutStock = product.stock !== '' && Number(product.stock) <= 0;
    const stockCount = product.stock !== '' ? Number(product.stock) : 10;
    const isBestseller = product.bestseller === '1' || product.bestseller === true || String(product.bestseller).toLowerCase() === 'yes';

    // Helper for Category Name
    const getCatName = (cat) => {
        if (!cat) return 'Timepiece';
        if (typeof cat === 'object') return cat.category_name || cat.name || 'Timepiece';
        const catStr = String(cat);
        const found = categories.find((c) => String(c._id) === catStr);
        if (found) return found.category_name || found.name || 'Timepiece';
        return /^[a-f\d]{24}$/i.test(catStr) ? 'Timepiece' : catStr;
    };

    return (
        <div>
            <Header />

            {/* Custom Embedded Styling for Product Detail Tabs */}
            <style>{`
                .pd-nav-tabs {
                    border-bottom: 1px solid #e5e7eb !important;
                    display: flex;
                    gap: 0;
                }
                .pd-nav-tabs .pd-nav-btn {
                    color: #6c757d;
                    background: transparent;
                    border: none;
                    border-bottom: 2px solid transparent;
                    padding: 0.75rem 1.5rem;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: 0.82rem;
                    font-weight: 700;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    transition: all 0.2s ease;
                    cursor: pointer;
                    margin-bottom: -1px;
                    flex: 1;
                    text-align: center;
                }
                .pd-nav-tabs .pd-nav-btn:hover {
                    color: #0b1a33;
                    border-bottom-color: #1e40af;
                }
                .pd-nav-tabs .pd-nav-btn.active {
                    color: #0b1a33;
                    border-bottom: 2px solid #0b1a33;
                    font-weight: 700;
                }
                .qty-btn-ctrl {
                    width: 36px;
                    height: 36px;
                    border-radius: 4px;
                    border: 1px solid #e2e8f0;
                    background: #ffffff;
                    color: #0b1a33;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .qty-btn-ctrl:hover:not(:disabled) {
                    background: #0b1a33;
                    color: #ffffff;
                    border-color: #0b1a33;
                }
                .qty-btn-ctrl:disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                }
            `}</style>

            <div className="container py-5">
                {/* Main Product Showcase Grid (Pooja Design) */}
                <div className="row g-5 align-items-start mb-5 pb-lg-3">

                    {/* Left Showcase: Image Frame */}
                    <div className="col-lg-6">
                        <div className="bg-white border rounded-4 shadow-sm p-4 p-md-5 text-center position-relative">
                            <div className="d-flex align-items-center justify-content-center py-2" style={{ minHeight: '420px' }}>
                                <img
                                    src={product.product_pic || product.pic || 'https://via.placeholder.com/400?text=Timepiece'}
                                    alt={product.product_name || product.name || 'Timepiece'}
                                    className="img-fluid rounded-3 object-fit-contain"
                                    style={{ maxHeight: '440px', maxWidth: '100%' }}
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/400?text=Timepiece';
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Product Info & Actions */}
                    <div className="col-lg-6 text-start" style={{ textAlign: 'left' }}>
                        <div className="ps-lg-2 text-start" style={{ textAlign: 'left' }}>

                            {/* Top Status & Signature Badge Row */}
                            <div className="d-flex align-items-center justify-content-between mb-3 text-start" style={{ textAlign: 'left' }}>
                                <div>
                                    {!isOutStock ? (
                                        <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1.5 fw-semibold small">
                                            In Stock ({stockCount} available)
                                        </span>
                                    ) : (
                                        <span className="badge bg-danger-subtle text-danger border border-danger-subtle rounded-pill px-3 py-1.5 fw-semibold small">
                                            Out of Stock
                                        </span>
                                    )}
                                </div>

                                {isBestseller && (
                                    <span
                                        className="badge rounded-pill px-3 py-2 fw-bold small text-uppercase shadow-sm"
                                        style={{
                                            background: '#0b1a33',
                                            color: '#ffffff',
                                            border: '1.5px solid #3b82f6',
                                            letterSpacing: '0.08em',
                                            fontSize: '0.78rem'
                                        }}
                                    >
                                        <i className="bi bi-star-fill me-1" style={{ color: '#fbbf24' }}></i> SIGNATURE
                                    </span>
                                )}
                            </div>

                            {/* Main Product Title */}
                            <h1 className="font-heading fw-bold text-navy fs-3 mb-3 text-capitalize text-start" style={{ textAlign: 'left' }}>
                                {product.product_name || product.name || 'Horologe Luxury Watch'}
                            </h1>

                            {/* Metadata Row: Brand, Category & Gender */}
                            <div className="row g-3 mb-3 text-start" style={{ textAlign: 'left' }}>
                                <div className="col-4 text-start" style={{ textAlign: 'left' }}>
                                    <span className="text-uppercase text-muted small fw-bold tracking-wider d-block mb-1 text-start" style={{ fontSize: '0.7rem', textAlign: 'left' }}>BRAND</span>
                                    <strong className="text-navy fs-6 d-block text-start" style={{ textAlign: 'left' }}>{product.brand || 'CHRONOVAULT'}</strong>
                                </div>
                                <div className="col-4 text-start" style={{ textAlign: 'left' }}>
                                    <span className="text-uppercase text-muted small fw-bold tracking-wider d-block mb-1 text-start" style={{ fontSize: '0.7rem', textAlign: 'left' }}>CATEGORY</span>
                                    <strong className="text-navy fs-6 d-block text-start" style={{ textAlign: 'left' }}>{getCatName(product.category)}</strong>
                                </div>
                                <div className="col-4 text-start" style={{ textAlign: 'left' }}>
                                    <span className="text-uppercase text-muted small fw-bold tracking-wider d-block mb-1 text-start" style={{ fontSize: '0.7rem', textAlign: 'left' }}>GENDER</span>
                                    <strong className="text-navy fs-6 d-block text-start" style={{ textAlign: 'left' }}>{product.gender ? String(product.gender).toUpperCase() : 'UNISEX'}</strong>
                                </div>
                            </div>

                            {/* Price Row */}
                            <div className="d-flex align-items-center flex-wrap gap-2 mb-4">
                                {discPercent > 0 ? (
                                    <>
                                        <span className="fs-5 text-muted text-decoration-line-through me-1">
                                            ₹{origPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </span>
                                        <span className="fs-2 fw-bold text-success me-2">
                                            ₹{finalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </span>
                                        <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2.5 py-1 small fw-semibold">
                                            ({discPercent}% OFF)
                                        </span>
                                    </>
                                ) : (
                                    <span className="fs-2 fw-bold text-navy">
                                        ₹{(origPrice > 0 ? origPrice : 490).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                )}
                            </div>

                            {/* Quantity Controls & Action Buttons */}
                            <div className="mb-4">
                                <div className="d-flex align-items-center gap-3 flex-wrap">
                                    {/* Quantity Counter (Preserved) */}
                                    <div className="d-flex align-items-center gap-2 border rounded-3 p-1 bg-white shadow-2xs">
                                        <button
                                            type="button"
                                            className="qty-btn-ctrl"
                                            onClick={() => setQty(Math.max(1, qty - 1))}
                                            disabled={qty <= 1}
                                        >
                                            -
                                        </button>
                                        <span className="px-3 fw-bold text-navy">{qty}</span>
                                        <button
                                            type="button"
                                            className="qty-btn-ctrl"
                                            onClick={() => setQty(qty + 1)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Add to Cart Button */}
                                    <button
                                        type="button"
                                        className="btn btn-luxury-dark py-2.5 px-4 font-nav text-uppercase tracking-wider fw-bold rounded-3 shadow-2xs d-inline-flex align-items-center justify-content-center text-decoration-none flex-grow-1"
                                        disabled={isOutStock}
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        <i className="bi bi-bag me-2"></i> Add To Cart
                                    </button>

                                    {/* Buy Now Button */}
                                    <a
                                        href="/cart"
                                        className="btn btn-luxury-outline py-2.5 px-4 font-nav text-uppercase tracking-wider fw-bold rounded-3 shadow-2xs d-inline-flex align-items-center justify-content-center text-decoration-none"
                                    >
                                        <i className="bi bi-lightning-charge me-2"></i> Buy Now
                                    </a>
                                </div>
                            </div>

                            {/* Detailed Information Tabs */}
                            <div className="bg-white border rounded-4 shadow-sm p-3 p-md-4 mt-4">
                                <div className="pd-nav-tabs border-bottom mb-3">
                                    <button
                                        type="button"
                                        className={`pd-nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('overview')}
                                    >
                                        Overview
                                    </button>
                                    <button
                                        type="button"
                                        className={`pd-nav-btn ${activeTab === 'specs' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('specs')}
                                    >
                                        Specs
                                    </button>
                                    <button
                                        type="button"
                                        className={`pd-nav-btn ${activeTab === 'shipping' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('shipping')}
                                    >
                                        Delivery
                                    </button>
                                </div>

                                <div className="tab-content text-start" style={{ textAlign: 'left' }}>
                                    {/* Tab 1: Description */}
                                    {activeTab === 'overview' && (
                                        <div className="text-start" style={{ textAlign: 'left' }}>
                                            <p className="text-secondary leading-relaxed mb-0 small text-start" style={{ lineHeight: '1.7', textAlign: 'left' }}>
                                                {product.descrip ||
                                                    'Crafted with utmost precision, this luxury timepiece features a durable stainless steel case, anti-reflective sapphire crystal glass, and high-precision mechanical movement built to last for generations.'}
                                            </p>
                                        </div>
                                    )}

                                    {/* Tab 2: Technical Specs Table */}
                                    {activeTab === 'specs' && (
                                        <div className="text-start" style={{ textAlign: 'left' }}>
                                            <table className="table table-striped table-borderless align-middle small mb-0 text-start" style={{ textAlign: 'left' }}>
                                                <tbody>
                                                    <tr>
                                                        <th className="text-muted fw-bold py-2 ps-2 text-start" style={{ width: '45%', textAlign: 'left' }}>
                                                            <i className="bi bi-gear text-blue me-2"></i> Movement
                                                        </th>
                                                        <td className="fw-bold text-navy py-2 pe-2 text-end" style={{ textAlign: 'right' }}>{product.movement || 'Automatic'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="text-muted fw-bold py-2 ps-2 text-start" style={{ textAlign: 'left' }}>
                                                            <i className="bi bi-disc text-blue me-2"></i> Case Diameter
                                                        </th>
                                                        <td className="fw-bold text-navy py-2 pe-2 text-end" style={{ textAlign: 'right' }}>{product.case_size || '40.5mm'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="text-muted fw-bold py-2 ps-2 text-start" style={{ textAlign: 'left' }}>
                                                            <i className="bi bi-palette text-blue me-2"></i> Dial Finish
                                                        </th>
                                                        <td className="fw-bold text-navy py-2 pe-2 text-end" style={{ textAlign: 'right' }}>{product.dial_color || 'Blue'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="text-muted fw-bold py-2 ps-2 text-start" style={{ textAlign: 'left' }}>
                                                            <i className="bi bi-link-45deg text-blue me-2"></i> Strap Material
                                                        </th>
                                                        <td className="fw-bold text-navy py-2 pe-2 text-end" style={{ textAlign: 'right' }}>{product.strap_material || 'Stainless Steel'}</td>
                                                    </tr>
                                                    {product.strap_color && (
                                                        <tr>
                                                            <th className="text-muted fw-bold py-2 ps-2 text-start" style={{ textAlign: 'left' }}>
                                                                <i className="bi bi-droplet text-blue me-2"></i> Strap Color
                                                            </th>
                                                            <td className="fw-bold text-navy py-2 pe-2 text-end" style={{ textAlign: 'right' }}>{product.strap_color}</td>
                                                        </tr>
                                                    )}
                                                    <tr>
                                                        <th className="text-muted fw-bold py-2 ps-2 text-start" style={{ textAlign: 'left' }}>
                                                            <i className="bi bi-water text-blue me-2"></i> Water Resistance
                                                        </th>
                                                        <td className="fw-bold text-navy py-2 pe-2 text-end" style={{ textAlign: 'right' }}>{product.water_resist || '50m'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="text-muted fw-bold py-2 ps-2 text-start" style={{ textAlign: 'left' }}>
                                                            <i className="bi bi-award text-blue me-2"></i> Authenticity
                                                        </th>
                                                        <td className="fw-bold text-navy py-2 pe-2 text-end" style={{ textAlign: 'right' }}>100% Genuine Certified</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    )}

                                    {/* Tab 3: Delivery & Authenticity */}
                                    {activeTab === 'shipping' && (
                                        <div className="d-flex flex-column gap-3 text-secondary leading-relaxed text-start" style={{ textAlign: 'left' }}>
                                            <div className="text-start" style={{ textAlign: 'left' }}>
                                                <h6 className="fw-bold text-navy mb-1 text-start" style={{ fontSize: '0.95rem', textAlign: 'left' }}>
                                                    <i className="bi bi-truck text-blue me-2"></i> Insured Express Delivery
                                                </h6>
                                                <p className="mb-0 text-muted text-start" style={{ fontSize: '0.88rem', textAlign: 'left' }}>
                                                    All ChronoVault orders are dispatched via insured express courier partners in luxury tamper-proof presentation boxes. Signature required upon delivery.
                                                </p>
                                            </div>
                                            <div className="border-top pt-2 text-start" style={{ textAlign: 'left' }}>
                                                <h6 className="fw-bold text-navy mb-1 text-start" style={{ fontSize: '0.95rem', textAlign: 'left' }}>
                                                    <i className="bi bi-shield-check text-blue me-2"></i> 2-Year International Warranty
                                                </h6>
                                                <p className="mb-0 text-muted text-start" style={{ fontSize: '0.88rem', textAlign: 'left' }}>
                                                    Every watch includes a 2-year movement warranty. Certified watchmakers inspect and service mechanical components should any factory defects arise.
                                                </p>
                                            </div>
                                            <div className="border-top pt-2 text-start" style={{ textAlign: 'left' }}>
                                                <h6 className="fw-bold text-navy mb-1 text-start" style={{ fontSize: '0.95rem', textAlign: 'left' }}>
                                                    <i className="bi bi-arrow-counterclockwise text-blue me-2"></i> 30-Day Money Back Guarantee
                                                </h6>
                                                <p className="mb-0 text-muted text-start" style={{ fontSize: '0.88rem', textAlign: 'left' }}>
                                                    If you are not completely satisfied with your purchase, return your unworn timepiece within 30 days for a full refund or exchange.
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
}
