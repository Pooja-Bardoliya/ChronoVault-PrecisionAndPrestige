import axios from 'axios';
import "./Admin.css";
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';
import AdminFooter from './AdminFooter';

export default function ShowProduct() {
    const [product, setProduct] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);



    // Modal State for Quick Specs View
    const [selectedSpecProduct, setSelectedSpecProduct] = useState(null);

    const getProduct = async () => {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:5000/api/product");
            setProduct(res.data || []);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    const getCategories = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/category");
            setCategories(res.data || []);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    useEffect(() => {
        getProduct();
        getCategories();
    }, []);

    const deleteProduct = async (pid, name) => {
        if (window.confirm(`Are you sure you want to delete "${name || 'this product'}"?`)) {
            try {
                await axios.delete(`http://localhost:5000/api/product/${pid}`);
                alert("Product deleted successfully!");
                getProduct();
            } catch (error) {
                alert("Something went wrong while deleting: " + error.message);
            }
        }
    };

    const filteredProducts = product;

    // Stats calculations
    const totalProducts = product.length;
    const bestsellerCount = product.filter((p) => p.bestseller === 'Yes' || p.bestseller === true || p.featured === 'Yes' || p.featured === true).length;
    const lowStockCount = product.filter((p) => Number(p.stock) > 0 && Number(p.stock) <= 5).length;
    const outOfStockCount = product.filter((p) => Number(p.stock) <= 0).length;

    // Helper for category display name
    const getCategoryName = (cat) => {
        if (!cat) return 'Uncategorized';
        if (typeof cat === 'object') return cat.category_name || 'Category';
        const found = categories.find((c) => c._id === cat);
        return found ? found.category_name : cat;
    };

    // Helper to calculate discounted price
    const calcFinalPrice = (price, discount) => {
        const p = Number(price) || 0;
        const d = Number(discount) || 0;
        if (d <= 0) return p;
        return Math.round(p - (p * d) / 100);
    };

    return (
        <>
            <AdminSidebar />
            <main className="main-content p-0">
                <AdminNavbar title="ALL PRODUCTS" />
                <div className="sp-container px-4 py-2">
                    <div className="sp-inv-header">
                        <div className="sp-inv-header-text">
                            <h2 className="sp-inv-title">Products Inventory</h2>
                            <p className="sp-inv-subtitle">
                                Manage your luxury watch collection, monitor stock availability, update pricing, and organize products with precision.
                            </p>
                        </div>
                        <Link to="/addproduct" className="sp-inv-add-btn">
                            <i className="bi bi-plus-lg"></i> ADD PRODUCT
                        </Link>
                    </div>

                    <div className="sp-inv-stats-grid">
                        <div className="sp-inv-card">
                            <div className="sp-inv-card-info">
                                <span className="sp-inv-card-title">PRODUCTS</span>
                                <h3 className="sp-inv-card-val">{totalProducts}</h3>
                            </div>
                            <div className="sp-inv-card-icon gold-box">
                                <i className="bi bi-box-seam-fill"></i>
                            </div>
                        </div>

                        <div className="sp-inv-card">
                            <div className="sp-inv-card-info">
                                <span className="sp-inv-card-title">FEATURED</span>
                                <h3 className="sp-inv-card-val">{bestsellerCount}</h3>
                            </div>
                            <div className="sp-inv-card-icon yellow-star">
                                <i className="bi bi-star-fill"></i>
                            </div>
                        </div>

                        <div className="sp-inv-card">
                            <div className="sp-inv-card-info">
                                <span className="sp-inv-card-title">LOW STOCK</span>
                                <h3 className="sp-inv-card-val">{lowStockCount}</h3>
                            </div>
                            <div className="sp-inv-card-icon amber-warn">
                                <i className="bi bi-exclamation-triangle-fill"></i>
                            </div>
                        </div>

                        <div className="sp-inv-card">
                            <div className="sp-inv-card-info">
                                <span className="sp-inv-card-title">OUT OF STOCK</span>
                                <h3 className="sp-inv-card-val">{outOfStockCount}</h3>
                            </div>
                            <div className="sp-inv-card-icon red-cross">
                                <i className="bi bi-x-circle-fill"></i>
                            </div>
                        </div>
                    </div>



                    {/* Main Content Area */}
                    <div className="sp-card">
                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                                <p className="mt-2 text-muted fw-semibold" style={{ fontSize: '0.9rem' }}>
                                    Fetching inventory products...
                                </p>
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="text-center py-5">
                                <i className="bi bi-search-heart text-muted" style={{ fontSize: '3rem' }}></i>
                                <h5 className="mt-3 text-dark fw-bold">No Products Found</h5>
                                <p className="text-muted" style={{ fontSize: '0.88rem' }}>
                                    No items currently in the catalog. Click "ADD PRODUCT" to add new timepieces.
                                </p>
                            </div>
                        ) : (
                            /* TABLE VIEW */
                            <div className="table-responsive">
                                <table className="sp-table">
                                    <thead>
                                        <tr>
                                            <th>SR NO</th>
                                            <th>IMAGE</th>
                                            <th>PRODUCT DETAILS</th>
                                            <th>BRAND</th>
                                            <th>CATEGORY</th>
                                            <th>GENDER</th>
                                            <th>PRICE</th>
                                            <th>STOCK</th>
                                            <th>BESTSELLER</th>
                                            <th className="text-end">ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredProducts.map((p, index) => {
                                            const finalPrice = calcFinalPrice(p.price, p.discount);
                                            const isBestseller = p.bestseller === 'Yes' || p.bestseller === true || p.featured === 'Yes' || p.featured === true;
                                            return (
                                                <tr key={p._id}>
                                                    <td className="text-start">
                                                        <div className="sp-sr-pill">{index + 1}</div>
                                                    </td>
                                                    <td className="text-start">
                                                        <div className="sp-thumb-box">
                                                            <img
                                                                src={p.pic || 'https://via.placeholder.com/60?text=Watch'}
                                                                alt={p.product_name}
                                                                onError={(e) => {
                                                                    e.target.src = 'https://via.placeholder.com/60?text=Watch';
                                                                }}
                                                            />
                                                        </div>
                                                    </td>
                                                    <td className="text-start">
                                                        <div className="sp-prod-title">{p.product_name}</div>
                                                        <div className="sp-prod-sub">
                                                            {p.movement || 'Automatic'} • {p.case_size || '40.5 mm'}
                                                        </div>
                                                    </td>
                                                    <td className="text-start text-dark" style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                                                        {p.brand || 'Casio'}
                                                    </td>
                                                    <td className="text-start text-dark" style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                                                        {getCategoryName(p.category)}
                                                    </td>
                                                    <td className="text-start text-secondary" style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                                                        {p.gender || 'Male'}
                                                    </td>
                                                    <td className="text-start">
                                                        <div className="sp-price-col">
                                                            <div className="sp-price-main-val">₹{Number(p.price || 0).toLocaleString()}</div>
                                                            {Number(p.discount) > 0 && (
                                                                <span className="sp-discount-tag">{Number(p.discount).toFixed(2)}% OFF</span>
                                                            )}
                                                            <div className="sp-price-final-val">
                                                                (₹{finalPrice.toLocaleString()})
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="text-start">
                                                        {Number(p.stock) > 0 ? (
                                                            <span className="sp-stock-pill-in">{p.stock} Units</span>
                                                        ) : (
                                                            <span className="sp-stock-pill-out">0 Units</span>
                                                        )}
                                                    </td>
                                                    <td className="text-start">
                                                        {isBestseller ? (
                                                            <span className="sp-bestseller-pill">
                                                                <i className="bi bi-star-fill"></i> Signature
                                                            </span>
                                                        ) : (
                                                            <span className="sp-standard-pill">Standard</span>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <div className="d-flex align-items-center justify-content-end gap-1">
                                                            <button
                                                                className="sp-action-btn sp-btn-view"
                                                                title="View Full Specifications"
                                                                onClick={() => setSelectedSpecProduct(p)}
                                                            >
                                                                <i className="bi bi-eye"></i>
                                                            </button>
                                                            <Link
                                                                to={`/editproduct/${p._id}`}
                                                                className="sp-action-btn sp-btn-edit"
                                                                title="Edit Product"
                                                            >
                                                                <i className="bi bi-pencil-square"></i>
                                                            </Link>
                                                            <button
                                                                className="sp-action-btn sp-btn-del"
                                                                title="Delete Product"
                                                                onClick={() => deleteProduct(p._id, p.product_name)}
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                {/* QUICK SPECS MODAL */}
                {selectedSpecProduct && (
                    <div className="sp-modal-backdrop" onClick={() => setSelectedSpecProduct(null)}>
                        <div className="sp-modal-card" onClick={(e) => e.stopPropagation()}>
                            <button
                                className="sp-modal-close-top"
                                onClick={() => setSelectedSpecProduct(null)}
                                title="Close"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                            <div className="sp-modal-grid">
                                {/* LEFT SIDE: ONLY PHOTO */}
                                <div className="sp-modal-img-col">
                                    <div className="sp-modal-img-box">
                                        <img
                                            src={selectedSpecProduct.pic || 'https://via.placeholder.com/400?text=Watch+Image'}
                                            alt={selectedSpecProduct.product_name}
                                            onError={(e) => {
                                                e.target.src = 'https://via.placeholder.com/400?text=Watch+Image';
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* RIGHT SIDE: ALL PRODUCT DETAILS */}
                                <div className="sp-modal-details-col">
                                    {/* TOP BADGES ROW */}
                                    <div className="sp-modal-top-badges">
                                        {Number(selectedSpecProduct.stock) > 0 ? (
                                            <span className="sp-badge-instock">In Stock</span>
                                        ) : (
                                            <span className="sp-badge-outstock">Out of Stock</span>
                                        )}

                                        {(selectedSpecProduct.bestseller === 'Yes' || selectedSpecProduct.bestseller === true || selectedSpecProduct.featured === 'Yes' || selectedSpecProduct.featured === true) && (
                                            <span className="sp-badge-signature">
                                                <i className="bi bi-star-fill text-warning me-1"></i> SIGNATURE
                                            </span>
                                        )}
                                    </div>

                                    {/* PRODUCT TITLE */}
                                    <h3 className="sp-modal-main-title">{selectedSpecProduct.product_name}</h3>

                                    {/* 5-COLUMN QUICK META */}
                                    <div className="sp-modal-meta-grid">
                                        <div className="sp-modal-meta-item">
                                            <span className="sp-modal-meta-label">BRAND</span>
                                            <span className="sp-modal-meta-val">{selectedSpecProduct.brand || 'Luxury Brand'}</span>
                                        </div>
                                        <div className="sp-modal-meta-item">
                                            <span className="sp-modal-meta-label">CATEGORY</span>
                                            <span className="sp-modal-meta-val">{getCategoryName(selectedSpecProduct.category)}</span>
                                        </div>
                                        <div className="sp-modal-meta-item">
                                            <span className="sp-modal-meta-label">GENDER</span>
                                            <span className="sp-modal-meta-val">{selectedSpecProduct.gender || 'Unisex'}</span>
                                        </div>
                                        <div className="sp-modal-meta-item">
                                            <span className="sp-modal-meta-label">STOCK</span>
                                            <span className="sp-modal-meta-val">{selectedSpecProduct.stock || 0}</span>
                                        </div>
                                        <div className="sp-modal-meta-item">
                                            <span className="sp-modal-meta-label">PUBLISHED</span>
                                            <span className="sp-modal-meta-val">
                                                {selectedSpecProduct.createdAt
                                                    ? new Date(selectedSpecProduct.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                                                    : '03 Aug, 2026'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* PRICING ROW */}
                                    <div className="sp-modal-pricing-row">
                                        {Number(selectedSpecProduct.discount) > 0 && (
                                            <span className="sp-modal-old-price">
                                                ₹{Number(selectedSpecProduct.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                            </span>
                                        )}
                                        <span className="sp-modal-final-price">
                                            ₹{calcFinalPrice(selectedSpecProduct.price, selectedSpecProduct.discount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                        </span>
                                        {Number(selectedSpecProduct.discount) > 0 && (
                                            <span className="sp-modal-disc-pill">
                                                ({selectedSpecProduct.discount}% OFF)
                                            </span>
                                        )}
                                    </div>

                                    {/* PRODUCT INFO */}
                                    <div className="sp-modal-info-block">
                                        <span className="sp-modal-section-title">PRODUCT INFO :</span>
                                        <p className="sp-modal-info-text">
                                            {selectedSpecProduct.descrip || 'No detailed description provided for this watch model.'}
                                        </p>
                                    </div>

                                    {/* DETAILS LIST */}
                                    <div className="sp-modal-details-block">
                                        <span className="sp-modal-details-title">Details :</span>
                                        <ul className="sp-modal-details-list">
                                            {selectedSpecProduct.movement && (
                                                <li>
                                                    <strong className="text-dark">Movement:</strong> {selectedSpecProduct.movement}
                                                </li>
                                            )}
                                            {selectedSpecProduct.case_size && (
                                                <li>
                                                    <strong className="text-dark">Case Diameter:</strong> {selectedSpecProduct.case_size}
                                                </li>
                                            )}
                                            {selectedSpecProduct.dial_color && (
                                                <li>
                                                    <strong className="text-dark">Dial Color:</strong> {selectedSpecProduct.dial_color}
                                                </li>
                                            )}
                                            {selectedSpecProduct.strap_material && (
                                                <li>
                                                    <strong className="text-dark">Strap Material:</strong> {selectedSpecProduct.strap_material}
                                                </li>
                                            )}
                                            {selectedSpecProduct.water_resist && (
                                                <li>
                                                    <strong className="text-dark">Water Resistance:</strong> {selectedSpecProduct.water_resist}
                                                </li>
                                            )}
                                            {selectedSpecProduct.strap_color && (
                                                <li>
                                                    <strong className="text-dark">Strap Color:</strong> {selectedSpecProduct.strap_color}
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <AdminFooter />
            </main>
        </>
    );
}

