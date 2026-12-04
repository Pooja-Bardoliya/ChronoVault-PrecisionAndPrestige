import React, { useEffect, useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';
import AdminFooter from './AdminFooter';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function AddProduct() {
    const navigate = useNavigate();
    const [category, setCategory] = useState([]);

    const getCat = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/category");
            setCategory(res.data);
        } catch (error) {
            alert('Something went wrong while fetching categories');
        }
    };

    useEffect(() => {
        getCat();
    }, []);

    const [product, setProduct] = useState({
        product_name: '',
        category: '',
        gender: 'Male',
        brand: '',
        price: '',
        discount: '',
        stock: '',
        movement: '',
        descrip: '',
        pic: '',
        bestseller: 'No',
        water_resist: '',
        dial_color: '',
        strap_material: '',
        strap_color: '',
        case_size: ''
    });

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const save = async (e) => {
        e.preventDefault();

        if (product.product_name.trim() === '') {
            alert("Enter Product Name");
            return;
        }

        if (product.category === '') {
            alert("Select Category");
            return;
        }

        if (product.gender === '') {
            alert("Select Gender");
            return;
        }

        if (product.brand === '') {
            alert("Select Brand");
            return;
        }

        if (product.price === '') {
            alert("Enter Price");
            return;
        }

        if (product.stock === '') {
            alert("Enter Stock");
            return;
        }

        if (product.movement === '') {
            alert("Select Movement");
            return;
        }

        if (product.descrip.trim() === '') {
            alert("Enter Description");
            return;
        }

        if (product.pic.trim() === '') {
            alert("Enter Product Picture URL");
            return;
        }

        if (product.bestseller === '') {
            alert("Select Bestseller status");
            return;
        }

        if (product.water_resist === '') {
            alert("Select Water Resistance");
            return;
        }

        if (product.dial_color === '') {
            alert("Select Dial Color");
            return;
        }

        if (product.strap_material === '') {
            alert("Select Strap Material");
            return;
        }

        if (product.strap_color === '') {
            alert("Select Strap Color");
            return;
        }

        if (product.case_size === '') {
            alert("Select Case Size");
            return;
        }

        try {
            await axios.post(
                "http://localhost:5000/api/product",
                product
            );

            alert("Product Inserted Successfully!");

            setProduct({
                product_name: '',
                category: '',
                gender: 'Male',
                brand: '',
                price: '',
                discount: '',
                stock: '',
                movement: '',
                descrip: '',
                pic: '',
                bestseller: 'No',
                water_resist: '',
                dial_color: '',
                strap_material: '',
                strap_color: '',
                case_size: ''
            });
            navigate("/showproduct");
        } catch (error) {
            alert("Something went wrong while adding product: " + error.message);
        }
    };

    return (
        <div>
            {/* Embedded Luxury Admin Theme Styles for Add Product */}
            <style>{`
                .ap-wrapper {
                    background: #f8fafc;
                    min-height: 100vh;
                    text-align: left !important;
                }

                .ap-container {
                    padding: 2rem 2.5rem 4rem 2.5rem;
                    max-width: 1120px;
                    margin: 0 auto;
                    font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;
                    text-align: left !important;
                }

                .ap-page-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 2rem;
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
                    text-align: left !important;
                }

                .ap-btn-back {
                    background: #0f172a;
                    color: #ffffff !important;
                    border: none;
                    border-radius: 8px;
                    padding: 0.65rem 1.3rem;
                    font-size: 0.78rem;
                    font-weight: 700;
                    letter-spacing: 0.5px;
                    text-decoration: none !important;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.2s ease;
                    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);
                }

                .ap-btn-back:hover {
                    background: #1e293b;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 16px rgba(15, 23, 42, 0.25);
                }

                .ap-card {
                    background: #ffffff;
                    border-radius: 16px;
                    padding: 2.5rem;
                    box-shadow: 0 4px 25px rgba(0, 0, 0, 0.03);
                    border: 1px solid #f1f5f9;
                    text-align: left !important;
                }

                .ap-card *, .ap-card input, .ap-card select, .ap-card textarea, .ap-card label, .ap-card span, .ap-card div, .ap-card p {
                    text-align: left !important;
                }

                .ap-badge {
                    background: #e0f2fe;
                    border: 1px solid #7dd3fc;
                    color: #0369a1;
                    font-weight: 700;
                    font-size: 0.72rem;
                    padding: 0.32rem 0.75rem;
                    border-radius: 6px;
                    letter-spacing: 0.6px;
                    text-transform: uppercase;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.45rem;
                    margin-bottom: 1.25rem;
                    text-align: left !important;
                }

                .ap-badge i {
                    color: #0284c7;
                    font-size: 0.85rem;
                }

                .ap-upload-box {
                    border: 2px dashed #cbd5e1;
                    background: #f8fafc;
                    border-radius: 12px;
                    padding: 2.2rem 1.5rem;
                    text-align: left !important;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: flex-start;
                    gap: 0.85rem;
                    transition: all 0.2s ease;
                    margin-bottom: 2rem;
                }

                .ap-upload-box:hover {
                    border-color: #94a3b8;
                    background: #f1f5f9;
                }

                .ap-upload-cloud-icon {
                    font-size: 2.5rem;
                    color: #94a3b8;
                    line-height: 1;
                    text-align: left !important;
                }

                .ap-btn-choose {
                    background: #0f172a;
                    color: #ffffff;
                    font-weight: 700;
                    font-size: 0.78rem;
                    letter-spacing: 0.5px;
                    padding: 0.6rem 1.3rem;
                    border-radius: 6px;
                    border: none;
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    transition: background 0.2s ease;
                }

                .ap-btn-choose:hover {
                    background: #1e293b;
                }

                .ap-upload-hint {
                    color: #94a3b8;
                    font-size: 0.78rem;
                    font-weight: 500;
                    margin: 0;
                    text-align: left !important;
                }

                .ap-field-group {
                    margin-bottom: 1.25rem;
                    text-align: left !important;
                }

                .ap-field-label {
                    display: flex;
                    align-items: center;
                    gap: 0.4rem;
                    font-size: 0.73rem;
                    font-weight: 700;
                    letter-spacing: 0.6px;
                    color: #475569;
                    margin-bottom: 0.45rem;
                    text-transform: uppercase;
                    text-align: left !important;
                }

                .ap-field-label i {
                    color: #0284c7;
                    font-size: 0.82rem;
                }

                .ap-input, .ap-select, .ap-textarea {
                    width: 100%;
                    height: 44px;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    padding: 0 0.9rem;
                    font-family: inherit;
                    font-size: 0.88rem;
                    font-weight: 400 !important;
                    color: #0f172a;
                    outline: none;
                    transition: all 0.2s ease;
                    text-align: left !important;
                }

                .ap-select option {
                    font-weight: 400 !important;
                }

                .ap-input:focus, .ap-select:focus, .ap-textarea:focus {
                    background: #ffffff;
                    border-color: #94a3b8;
                    box-shadow: 0 0 0 3px rgba(148, 163, 184, 0.15);
                }

                .ap-input::placeholder, .ap-textarea::placeholder {
                    color: #94a3b8;
                    font-weight: 400;
                }

                .ap-textarea {
                    height: auto;
                    min-height: 105px;
                    padding: 0.75rem 0.9rem;
                    resize: vertical;
                }

                .ap-gender-box {
                    height: 44px;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    padding: 0 1rem;
                    gap: 1.5rem;
                }

                .ap-radio-label {
                    display: flex;
                    align-items: center;
                    gap: 0.45rem;
                    font-size: 0.85rem;
                    font-weight: 600;
                    color: #334155;
                    cursor: pointer;
                    margin: 0;
                }

                .ap-radio-label input[type="radio"] {
                    accent-color: #0f172a;
                    width: 16px;
                    height: 16px;
                    cursor: pointer;
                }

                .ap-bestseller-bar {
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    height: 48px;
                    padding: 0 1.2rem;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }

                .ap-bestseller-title {
                    font-size: 0.85rem;
                    font-weight: 600;
                    color: #334155;
                }

                .ap-bestseller-toggle {
                    display: flex;
                    align-items: center;
                    gap: 0.55rem;
                    font-size: 0.85rem;
                    font-weight: 700;
                    color: #0f172a;
                    cursor: pointer;
                    margin: 0;
                }

                .ap-bestseller-toggle input[type="checkbox"] {
                    accent-color: #0f172a;
                    width: 18px;
                    height: 18px;
                    cursor: pointer;
                    border-radius: 4px;
                }

                .ap-grid-2 {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 1.2rem;
                }

                .ap-grid-3 {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 1.2rem;
                }

                .ap-preview-card {
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    padding: 1rem;
                    min-height: 105px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                }

                .ap-preview-card img {
                    max-height: 110px;
                    max-width: 100%;
                    object-fit: contain;
                    border-radius: 8px;
                }

                .ap-form-actions {
                    display: flex;
                    align-items: center;
                    margin-top: 2rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #f1f5f9;
                }

                .ap-btn-submit {
                    width: 100%;
                    height: 48px;
                    background: #0f172a;
                    color: #ffffff;
                    font-weight: 700;
                    font-size: 0.9rem;
                    border-radius: 8px;
                    border: none;
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.2);
                    transition: all 0.2s ease;
                }

                .ap-btn-submit:hover {
                    background: #1e293b;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.3);
                }

                @media (max-width: 768px) {
                    .ap-grid-2, .ap-grid-3 {
                        grid-template-columns: 1fr;
                    }
                    .ap-container {
                        padding: 1.2rem;
                    }
                    .ap-card {
                        padding: 1.5rem;
                    }
                }
            `}</style>

            <AdminSidebar />

            <main className="main-content p-0 ap-wrapper">
                <AdminNavbar title="ADD PRODUCT" />

                <div className="ap-container">
                    {/* Page Header */}
                    <div className="ap-page-header">
                        <div>
                            <h2 className="ap-title">Add Product</h2>
                            <p className="ap-subtitle">Add luxury timepiece models, specifications, and catalog gallery</p>
                        </div>
                        <Link to="/showproduct" className="ap-btn-back">
                            <i className="bi bi-arrow-left"></i> BACK TO PRODUCTS
                        </Link>
                    </div>

                    {/* Main Form Card */}
                    <div className="ap-card">
                        <form onSubmit={save} noValidate>
                            {/* SECTION 1: PRODUCT IMAGE */}
                            <div className="ap-badge">
                                <i className="bi bi-image-fill"></i> PRODUCT IMAGE
                            </div>

                            <div className="ap-grid-2 mb-4">
                                {/* Left Side: Live Watch Preview */}
                                <div className="ap-field-group mb-0">
                                    <label className="ap-field-label">
                                        <i className="bi bi-eye-fill"></i> WATCH LIVE PREVIEW
                                    </label>
                                    <div className="ap-preview-card" style={{ minHeight: '200px', height: 'calc(100% - 28px)' }}>
                                        {product.pic ? (
                                            <img
                                                src={product.pic}
                                                alt="Watch Preview"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        ) : (
                                            <div className="text-muted" style={{ fontSize: '0.82rem' }}>
                                                <i className="bi bi-image text-secondary d-block fs-2 mb-1"></i>
                                                Watch preview image will appear here
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Side: Image URL Field */}
                                <div className="ap-field-group mb-0">
                                    <label className="ap-field-label">
                                        <i className="bi bi-link-45deg"></i> PRODUCT IMAGE URL
                                    </label>
                                    <div className="ap-upload-box mb-0" style={{ minHeight: '200px', height: 'calc(100% - 28px)', justifyContent: 'center' }}>
                                        <p className="ap-upload-hint mb-2" style={{ fontSize: '0.82rem', color: '#64748b' }}>
                                            Paste high resolution product timepiece image link (PNG, JPEG, WebP)
                                        </p>

                                        {/* Image URL Field */}
                                        <div className="w-100">
                                            <input
                                                id="pic-url-input"
                                                type="text"
                                                name="pic"
                                                className="ap-input"
                                                value={product.pic}
                                                onChange={handleChange}
                                                placeholder="Enter Product Image URL (https://...)"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION 2: PRIMARY INFORMATION */}
                            <div className="ap-badge mt-2">
                                <i className="bi bi-geo-alt-fill"></i> PRIMARY INFORMATION
                            </div>

                            {/* Product Name */}
                            <div className="ap-field-group">
                                <label className="ap-field-label">
                                    <i className="bi bi-tag-fill"></i> PRODUCT NAME :
                                </label>
                                <input
                                    type="text"
                                    name="product_name"
                                    className="ap-input"
                                    value={product.product_name}
                                    onChange={handleChange}
                                    placeholder="Enter Product name"
                                    required
                                />
                            </div>

                            <div className="ap-grid-3">
                                {/* Brand */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-box-seam-fill"></i> BRAND
                                    </label>
                                    <select
                                        name="brand"
                                        className="ap-select"
                                        value={product.brand}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose Brand</option>
                                        <option value="Titan">Titan</option>
                                        <option value="Fastrack">Fastrack</option>
                                        <option value="Casio">Casio</option>
                                        <option value="Fossil">Fossil</option>
                                        <option value="Sonata">Sonata</option>
                                        <option value="Timex">Timex</option>
                                        <option value="Tommy Hilfiger">Tommy Hilfiger</option>
                                    </select>
                                </div>

                                {/* Category */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-layers-fill"></i> CATEGORY
                                    </label>
                                    <select
                                        name="category"
                                        className="ap-select"
                                        value={product.category}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose Category</option>
                                        {category.map((c) => (
                                            <option key={c._id} value={c._id}>{c.category_name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Gender */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-gender-ambiguous"></i> GENDER
                                    </label>
                                    <div className="ap-gender-box">
                                        <label className="ap-radio-label">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="Male"
                                                checked={product.gender === 'Male' || product.gender === 'Men'}
                                                onChange={() => setProduct({ ...product, gender: 'Male' })}
                                            />
                                            Male
                                        </label>
                                        <label className="ap-radio-label">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="Female"
                                                checked={product.gender === 'Female' || product.gender === 'Women'}
                                                onChange={() => setProduct({ ...product, gender: 'Female' })}
                                            />
                                            Female
                                        </label>
                                        <label className="ap-radio-label">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="Unisex"
                                                checked={product.gender === 'Unisex'}
                                                onChange={() => setProduct({ ...product, gender: 'Unisex' })}
                                            />
                                            Unisex
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION 3: PRICING & INVENTORY */}
                            <div className="ap-badge mt-3">
                                <i className="bi bi-currency-rupee"></i> PRICING & INVENTORY
                            </div>

                            <div className="ap-grid-3">
                                {/* Price */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-currency-rupee"></i> PRICE (₹)
                                    </label>
                                    <input
                                        type="number"
                                        name="price"
                                        className="ap-input"
                                        value={product.price}
                                        onChange={handleChange}
                                        placeholder="e.g. 15999"
                                        required
                                    />
                                </div>

                                {/* Discount */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-percent"></i> DISCOUNT (₹ OR %)
                                    </label>
                                    <input
                                        type="number"
                                        name="discount"
                                        className="ap-input"
                                        value={product.discount}
                                        onChange={handleChange}
                                        placeholder="e.g. 10"
                                    />
                                </div>

                                {/* Stock */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-boxes"></i> STOCK QUANTITY
                                    </label>
                                    <input
                                        type="number"
                                        name="stock"
                                        className="ap-input"
                                        value={product.stock}
                                        onChange={handleChange}
                                        placeholder="Enter Stock Quantity"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Bestseller Status */}
                            <div className="ap-field-group">
                                <label className="ap-field-label">
                                    <i className="bi bi-star-fill"></i> BESTSELLER STATUS
                                </label>
                                <div className="ap-bestseller-bar">
                                    <span className="ap-bestseller-title">Feature on Homepage / Signature Collection</span>
                                    <label className="ap-bestseller-toggle">
                                        <input
                                            type="checkbox"
                                            checked={product.bestseller === 'Yes'}
                                            onChange={(e) => setProduct({ ...product, bestseller: e.target.checked ? 'Yes' : 'No' })}
                                        />
                                        Yes
                                    </label>
                                </div>
                            </div>

                            {/* SECTION 4: TECHNICAL SPECIFICATIONS */}
                            <div className="ap-badge mt-3">
                                <i className="bi bi-gear-wide-connected"></i> TECHNICAL SPECIFICATIONS
                            </div>

                            <div className="ap-grid-3">
                                {/* Movement */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-gear-fill"></i> MOVEMENT
                                    </label>
                                    <select
                                        name="movement"
                                        className="ap-select"
                                        value={product.movement}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose Movement</option>
                                        <option value="Quartz">Quartz</option>
                                        <option value="Automatic">Automatic</option>
                                        <option value="Mechanical">Mechanical</option>
                                        <option value="Digital">Digital</option>
                                        <option value="Smart">Smart</option>
                                    </select>
                                </div>

                                {/* Case Diameter / Size */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-aspect-ratio-fill"></i> CASE DIAMETER
                                    </label>
                                    <select
                                        name="case_size"
                                        className="ap-select"
                                        value={product.case_size}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">e.g. 40mm, 42mm</option>
                                        <option value="28mm">28mm</option>
                                        <option value="30mm">30mm</option>
                                        <option value="32mm">32mm</option>
                                        <option value="34mm">34mm</option>
                                        <option value="36mm">36mm</option>
                                        <option value="38mm">38mm</option>
                                        <option value="40mm">40mm</option>
                                        <option value="42mm">42mm</option>
                                        <option value="44mm">44mm</option>
                                        <option value="46mm">46mm</option>
                                        <option value="48mm">48mm</option>
                                    </select>
                                </div>

                                {/* Water Resistance */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-water"></i> WATER RESISTANCE
                                    </label>
                                    <select
                                        name="water_resist"
                                        className="ap-select"
                                        value={product.water_resist}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">e.g. 50M, 100M Water Resistant</option>
                                        <option value="30M">30M Water Resistant</option>
                                        <option value="50M">50M Water Resistant</option>
                                        <option value="100M">100M Water Resistant</option>
                                        <option value="200M">200M Water Resistant</option>
                                        <option value="300M">300M Water Resistant</option>
                                        <option value="No">No Water Resistance</option>
                                    </select>
                                </div>
                            </div>

                            <div className="ap-grid-3">
                                {/* Dial Color */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-palette-fill"></i> DIAL COLOR
                                    </label>
                                    <select
                                        name="dial_color"
                                        className="ap-select"
                                        value={product.dial_color}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose Dial Color</option>
                                        <option value="Black">Black</option>
                                        <option value="White">White</option>
                                        <option value="Blue">Blue</option>
                                        <option value="Green">Green</option>
                                        <option value="Brown">Brown</option>
                                        <option value="Silver">Silver</option>
                                        <option value="Gold">Gold</option>
                                        <option value="Grey">Grey</option>
                                    </select>
                                </div>

                                {/* Strap Material */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-link-45deg"></i> STRAP MATERIAL
                                    </label>
                                    <select
                                        name="strap_material"
                                        className="ap-select"
                                        value={product.strap_material}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose Strap Material</option>
                                        <option value="Leather">Leather</option>
                                        <option value="Stainless Steel">Stainless Steel</option>
                                        <option value="Silicone">Silicone</option>
                                        <option value="Rubber">Rubber</option>
                                        <option value="Nylon">Nylon</option>
                                        <option value="Titanium">Titanium</option>
                                    </select>
                                </div>

                                {/* Strap Color */}
                                <div className="ap-field-group">
                                    <label className="ap-field-label">
                                        <i className="bi bi-paint-bucket"></i> STRAP COLOR
                                    </label>
                                    <select
                                        name="strap_color"
                                        className="ap-select"
                                        value={product.strap_color}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose Strap Color</option>
                                        <option value="Black">Black</option>
                                        <option value="Brown">Brown</option>
                                        <option value="Blue">Blue</option>
                                        <option value="Silver">Silver</option>
                                        <option value="Gold">Gold</option>
                                        <option value="Green">Green</option>
                                        <option value="White">White</option>
                                    </select>
                                </div>
                            </div>

                            {/* SECTION 5: DESCRIPTION */}
                            <div className="ap-badge mt-3">
                                <i className="bi bi-file-text-fill"></i> DESCRIPTION
                            </div>

                            <div className="ap-field-group">
                                <label className="ap-field-label">
                                    <i className="bi bi-justify-left"></i> PRODUCT DESCRIPTION
                                </label>
                                <textarea
                                    name="descrip"
                                    className="ap-textarea"
                                    value={product.descrip}
                                    onChange={handleChange}
                                    placeholder="Write detailed craftsmanship description..."
                                    required
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="ap-form-actions">
                                <button type="submit" className="ap-btn-submit">
                                    <i className="bi bi-plus-lg"></i> Add Product to Catalog
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <AdminFooter />
            </main>
        </div>
    );
}
