import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';
import AdminFooter from './AdminFooter';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function AddCategory() {
    const navigate = useNavigate();
    const [category, setCategory] = useState({
        category_name: '',
        category_pic: ''
    });

    const handleChange = (e) => {
        setCategory({
            ...category,
            [e.target.name]: e.target.value
        });
    };

    const save = async (e) => {
        e.preventDefault();

        if (category.category_name.trim() === '') {
            alert("Enter Category Name");
            return;
        }

        if (category.category_pic.trim() === '') {
            alert("Enter Category Picture URL");
            return;
        }

        try {
            await axios.post("http://localhost:5000/api/category", category);
            alert('Category inserted successfully!');
            navigate('/showcategory');
        } catch (error) {
            alert('Something went wrong while adding category.');
        }
    };

    return (
        <div>
            {/* Embedded Luxury Admin Theme Styles for Add Category */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Cinzel:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

                .ac-wrapper {
                    background: #f8fafc;
                    min-height: 100vh;
                    text-align: left !important;
                }

                .ac-container {
                    padding: 2rem 2.5rem 4rem 2.5rem;
                    max-width: 1120px;
                    margin: 0 auto;
                    font-family: 'Inter', sans-serif;
                    text-align: left !important;
                }

                .ac-page-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 2rem;
                    text-align: left !important;
                }

                .ac-title {
                    font-family: 'Cormorant Garamond', 'Cinzel', serif;
                    font-size: 2.3rem;
                    font-weight: 700;
                    color: #0b132a;
                    margin: 0 0 0.35rem 0;
                    letter-spacing: -0.5px;
                    text-align: left !important;
                }

                .ac-subtitle {
                    font-family: 'Inter', sans-serif;
                    font-size: 0.92rem;
                    color: #64748b;
                    margin: 0;
                    line-height: 1.5;
                    text-align: left !important;
                }

                .ac-btn-back {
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

                .ac-btn-back:hover {
                    background: #1e293b;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 16px rgba(15, 23, 42, 0.25);
                }

                .ac-card {
                    background: #ffffff;
                    border-radius: 16px;
                    padding: 2.5rem;
                    box-shadow: 0 4px 25px rgba(0, 0, 0, 0.03);
                    border: 1px solid #f1f5f9;
                    text-align: left !important;
                }

                .ac-card *, .ac-card input, .ac-card select, .ac-card textarea, .ac-card label, .ac-card span, .ac-card div, .ac-card p {
                    text-align: left !important;
                }

                .ac-badge {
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

                .ac-badge i {
                    color: #0284c7;
                    font-size: 0.85rem;
                }

                .ac-field-group {
                    margin-bottom: 1.25rem;
                    text-align: left !important;
                }

                .ac-field-label {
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

                .ac-field-label i {
                    color: #0284c7;
                    font-size: 0.82rem;
                }

                .ac-input {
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

                .ac-input:focus {
                    background: #ffffff;
                    border-color: #94a3b8;
                    box-shadow: 0 0 0 3px rgba(148, 163, 184, 0.15);
                }

                .ac-input::placeholder {
                    color: #94a3b8;
                    font-weight: 400;
                }

                .ac-grid-2 {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 1.2rem;
                }

                .ac-preview-card {
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    padding: 1rem;
                    min-height: 180px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                }

                .ac-preview-card img {
                    max-height: 160px;
                    max-width: 100%;
                    object-fit: contain;
                    border-radius: 8px;
                }

                .ac-form-actions {
                    display: flex;
                    align-items: center;
                    margin-top: 2rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #f1f5f9;
                }

                .ac-btn-submit {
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

                .ac-btn-submit:hover {
                    background: #1e293b;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.3);
                }

                @media (max-width: 768px) {
                    .ac-grid-2 {
                        grid-template-columns: 1fr;
                    }
                    .ac-container {
                        padding: 1.2rem;
                    }
                    .ac-card {
                        padding: 1.5rem;
                    }
                }
            `}</style>

            <AdminSidebar />

            <main className="main-content p-0 ac-wrapper">
                <AdminNavbar title="ADD CATEGORY" />

                <div className="ac-container">
                    {/* Page Header */}
                    <div className="ac-page-header">
                        <div>
                            <h2 className="ac-title">Add New Category</h2>
                            <p className="ac-subtitle">Create a new watch category to organize timepieces and manage catalog structure.</p>
                        </div>
                        <Link to="/showcategory" className="ac-btn-back">
                            <i className="bi bi-arrow-left"></i> BACK TO CATEGORIES
                        </Link>
                    </div>

                    {/* Main Form Card */}
                    <div className="ac-card">
                        <form onSubmit={save} noValidate>
                            {/* SECTION 1: CATEGORY IMAGE */}
                            <div className="ac-badge">
                                <i className="bi bi-image-fill"></i> CATEGORY IMAGE
                            </div>

                            <div className="ac-grid-2 mb-4">
                                {/* Left Side: Live Category Preview */}
                                <div className="ac-field-group mb-0">
                                    <label className="ac-field-label">
                                        <i className="bi bi-eye-fill"></i> CATEGORY LIVE PREVIEW
                                    </label>
                                    <div className="ac-preview-card" style={{ height: 'calc(100% - 28px)' }}>
                                        {category.category_pic ? (
                                            <img
                                                src={category.category_pic}
                                                alt="Category Preview"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        ) : (
                                            <div className="text-center text-muted" style={{ fontSize: '0.85rem' }}>
                                                <i className="bi bi-image text-secondary d-block mb-2" style={{ fontSize: '2rem' }}></i>
                                                Image preview will appear here
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Side: Image URL Input */}
                                <div className="ac-field-group mb-0 d-flex flex-column justify-content-center">
                                    <label className="ac-field-label">
                                        <i className="bi bi-link-45deg"></i> CATEGORY IMAGE URL
                                    </label>
                                    <input
                                        type="text"
                                        className="ac-input"
                                        name="category_pic"
                                        value={category.category_pic}
                                        onChange={handleChange}
                                        placeholder="Paste category image URL here (https://...)"
                                        required
                                    />
                                    <small className="text-muted mt-2 d-block" style={{ fontSize: '0.78rem' }}>
                                        Provide a high quality image link for category thumbnail
                                    </small>
                                </div>
                            </div>

                            {/* SECTION 2: CATEGORY INFORMATION */}
                            <div className="ac-badge">
                                <i className="bi bi-tag-fill"></i> CATEGORY INFORMATION
                            </div>

                            <div className="ac-field-group mb-4">
                                <label className="ac-field-label">
                                    <i className="bi bi-tag-fill"></i> CATEGORY NAME
                                </label>
                                <input
                                    type="text"
                                    className="ac-input"
                                    name="category_name"
                                    value={category.category_name}
                                    onChange={handleChange}
                                    placeholder="e.g. Chronograph, Automatic, Luxury Watches, Diver Watches"
                                    required
                                />
                            </div>

                            {/* Full Width Submit Button */}
                            <div className="ac-form-actions">
                                <button type="submit" className="ac-btn-submit w-100">
                                    <i className="bi bi-plus-lg me-1"></i> ADD CATEGORY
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
