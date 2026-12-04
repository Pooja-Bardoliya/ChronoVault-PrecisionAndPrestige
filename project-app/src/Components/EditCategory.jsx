import React, { useEffect, useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';
import AdminFooter from './AdminFooter';
import axios from 'axios';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function EditCategory() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [category, setCategory] = useState({
        category_name: '',
        category_pic: ''
    });

    const getCategory = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/category/${id}`);
            setCategory(res.data);
        } catch (error) {
            alert('Error fetching category data.');
        }
    };

    useEffect(() => {
        getCategory();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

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
            await axios.put(`http://localhost:5000/api/category/${id}`, category);
            alert('Category updated successfully!');
            navigate('/showcategory');
        } catch (error) {
            alert('Something went wrong while updating category.');
        }
    };

    return (
        <div>
            {/* Embedded Luxury Admin Theme Styles for Edit Category */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Cinzel:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

                .ec-wrapper {
                    background: #f8fafc;
                    min-height: 100vh;
                    text-align: left !important;
                }

                .ec-container {
                    padding: 2rem 2.5rem 4rem 2.5rem;
                    max-width: 1120px;
                    margin: 0 auto;
                    font-family: 'Inter', sans-serif;
                    text-align: left !important;
                }

                .ec-page-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 2rem;
                    text-align: left !important;
                }

                .ec-title {
                    font-family: 'Cormorant Garamond', 'Cinzel', serif;
                    font-size: 2.3rem;
                    font-weight: 700;
                    color: #0b132a;
                    margin: 0 0 0.35rem 0;
                    letter-spacing: -0.5px;
                    text-align: left !important;
                }

                .ec-subtitle {
                    font-family: 'Inter', sans-serif;
                    font-size: 0.92rem;
                    color: #64748b;
                    margin: 0;
                    line-height: 1.5;
                    text-align: left !important;
                }

                .ec-btn-back {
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

                .ec-btn-back:hover {
                    background: #1e293b;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 16px rgba(15, 23, 42, 0.25);
                }

                .ec-card {
                    background: #ffffff;
                    border-radius: 16px;
                    padding: 2.5rem;
                    box-shadow: 0 4px 25px rgba(0, 0, 0, 0.03);
                    border: 1px solid #f1f5f9;
                    text-align: left !important;
                }

                .ec-card *, .ec-card input, .ec-card select, .ec-card textarea, .ec-card label, .ec-card span, .ec-card div, .ec-card p {
                    text-align: left !important;
                }

                .ec-badge {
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

                .ec-badge i {
                    color: #0284c7;
                    font-size: 0.85rem;
                }

                .ec-field-group {
                    margin-bottom: 1.25rem;
                    text-align: left !important;
                }

                .ec-field-label {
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

                .ec-field-label i {
                    color: #0284c7;
                    font-size: 0.82rem;
                }

                .ec-input {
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

                .ec-input:focus {
                    background: #ffffff;
                    border-color: #94a3b8;
                    box-shadow: 0 0 0 3px rgba(148, 163, 184, 0.15);
                }

                .ec-input::placeholder {
                    color: #94a3b8;
                    font-weight: 400;
                }

                .ec-grid-2 {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 1.2rem;
                }

                .ec-preview-card {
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

                .ec-preview-card img {
                    max-height: 160px;
                    max-width: 100%;
                    object-fit: contain;
                    border-radius: 8px;
                }

                .ec-form-actions {
                    display: flex;
                    align-items: center;
                    margin-top: 2rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #f1f5f9;
                }

                .ec-btn-submit {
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

                .ec-btn-submit:hover {
                    background: #1e293b;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.3);
                }

                @media (max-width: 768px) {
                    .ec-grid-2 {
                        grid-template-columns: 1fr;
                    }
                    .ec-container {
                        padding: 1.2rem;
                    }
                    .ec-card {
                        padding: 1.5rem;
                    }
                }
            `}</style>

            <AdminSidebar />

            <main className="main-content p-0 ec-wrapper">
                <AdminNavbar title="EDIT CATEGORY" />

                <div className="ec-container">
                    {/* Page Header */}
                    <div className="ec-page-header">
                        <div>
                            <h2 className="ec-title">Edit Category</h2>
                            <p className="ec-subtitle">Modify category details, cover image URL, and catalog classification.</p>
                        </div>
                        <Link to="/showcategory" className="ec-btn-back">
                            <i className="bi bi-arrow-left"></i> BACK TO CATEGORIES
                        </Link>
                    </div>

                    {/* Main Form Card */}
                    <div className="ec-card">
                        <form onSubmit={save} noValidate>
                            {/* SECTION 1: CATEGORY IMAGE */}
                            <div className="ec-badge">
                                <i className="bi bi-image-fill"></i> 01 CATEGORY IMAGE
                            </div>

                            <div className="ec-grid-2 mb-4">
                                {/* Left Side: Live Category Preview */}
                                <div className="ec-field-group mb-0">
                                    <label className="ec-field-label">
                                        <i className="bi bi-eye-fill"></i> CATEGORY LIVE PREVIEW
                                    </label>
                                    <div className="ec-preview-card" style={{ height: 'calc(100% - 28px)' }}>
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
                                <div className="ec-field-group mb-0 d-flex flex-column justify-content-center">
                                    <label className="ec-field-label">
                                        <i className="bi bi-link-45deg"></i> CATEGORY IMAGE URL
                                    </label>
                                    <input
                                        type="text"
                                        className="ec-input"
                                        name="category_pic"
                                        value={category.category_pic || ''}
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
                            <div className="ec-badge">
                                <i className="bi bi-tag-fill"></i> 02 CATEGORY INFORMATION
                            </div>

                            <div className="ec-field-group mb-4">
                                <label className="ec-field-label">
                                    <i className="bi bi-tag-fill"></i> CATEGORY NAME
                                </label>
                                <input
                                    type="text"
                                    className="ec-input"
                                    name="category_name"
                                    value={category.category_name || ''}
                                    onChange={handleChange}
                                    placeholder="e.g. Chronograph, Automatic, Luxury Watches, Diver Watches"
                                    required
                                />
                            </div>

                            {/* Full Width Submit Button */}
                            <div className="ec-form-actions">
                                <button type="submit" className="ec-btn-submit w-100">
                                    <i className="bi bi-check-circle me-1"></i> UPDATE CATEGORY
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
