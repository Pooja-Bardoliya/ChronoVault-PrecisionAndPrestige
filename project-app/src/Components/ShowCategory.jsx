import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';
import AdminFooter from './AdminFooter';

export default function ShowCategory() {
    const [category, setCategory] = useState([]);
    const [loading, setLoading] = useState(true);

    const getCat = async () => {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:5000/api/category");
            setCategory(res.data || []);
        } catch (error) {
            console.error("Error fetching categories:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCat();
    }, []);

    const deleteCategory = async (cid, name) => {
        if (window.confirm(`Are you sure you want to delete category "${name || 'this category'}"?`)) {
            try {
                await axios.delete(`http://localhost:5000/api/category/${cid}`);
                alert('Category deleted successfully!');
                getCat();
            } catch (error) {
                alert('Something went wrong while deleting: ' + error.message);
            }
        }
    };

    return (
        <>
            {/* Embedded Custom Styles matching ShowProduct Luxury Theme */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Cinzel:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

                .sc-container {
                    max-width: 1320px;
                    margin: 0 auto;
                    font-family: 'Inter', sans-serif;
                }

                .sc-inv-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-top: 0.8rem;
                    margin-bottom: 1.8rem;
                    flex-wrap: wrap;
                    gap: 1.2rem;
                    text-align: left;
                }

                .sc-inv-header-text {
                    flex: 1;
                    min-width: 280px;
                    text-align: left;
                }

                .sc-inv-title {
                    font-family: 'Cormorant Garamond', 'Cinzel', serif;
                    font-size: 2.3rem;
                    font-weight: 700;
                    color: #0b132a;
                    margin: 0 0 0.35rem 0;
                    letter-spacing: -0.5px;
                    text-align: left;
                }

                .sc-inv-subtitle {
                    font-family: 'Inter', sans-serif;
                    font-size: 0.92rem;
                    color: #64748b;
                    margin: 0;
                    line-height: 1.5;
                    max-width: 850px;
                    text-align: left;
                }

                .sc-inv-add-btn {
                    background: #0d1527;
                    color: #ffffff !important;
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    padding: 0.75rem 1.4rem;
                    border-radius: 10px;
                    font-family: 'Inter', sans-serif;
                    font-weight: 700;
                    font-size: 0.8rem;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                    text-decoration: none !important;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    box-shadow: 0 4px 14px rgba(13, 21, 39, 0.25);
                    transition: all 0.25s ease;
                    white-space: nowrap;
                }

                .sc-inv-add-btn:hover {
                    background: #172442;
                    color: #ffffff !important;
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(13, 21, 39, 0.35);
                }

                /* MAIN CARD CONTAINER */
                .sc-card {
                    background: white;
                    border-radius: 22px;
                    box-shadow: 0 8px 24px rgba(10, 26, 47, 0.05);
                    border: 1px solid #eef3f9;
                    overflow: hidden;
                    padding: 1.8rem 2rem;
                    margin-bottom: 2rem;
                }

                /* TABLE STYLING */
                .sc-table {
                    width: 100%;
                    border-collapse: separate;
                    border-spacing: 0;
                    margin: 0;
                    text-align: left !important;
                }

                .sc-table th {
                    background: transparent;
                    color: #64748b;
                    font-size: 0.75rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.8px;
                    padding: 1rem 1.2rem;
                    border-bottom: 1.5px solid #f1f5f9;
                    white-space: nowrap;
                    text-align: left;
                }

                .sc-table th.text-end, .sc-table th:last-child {
                    text-align: right !important;
                }

                .sc-table td {
                    padding: 1.2rem 1.2rem;
                    vertical-align: middle;
                    border-bottom: 1px solid #f1f5f9;
                    color: #1e293b;
                    font-size: 0.88rem;
                    font-weight: 400;
                    text-align: left !important;
                }

                .sc-table tr:last-child td {
                    border-bottom: none;
                }

                .sc-table tr:hover td {
                    background: #f8fafc;
                }

                .sc-sr-pill {
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    width: 32px;
                    height: 32px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 500;
                    color: #64748b;
                    font-size: 0.8rem;
                }

                /* THUMBNAIL */
                .sc-thumb-box {
                    width: 52px;
                    height: 52px;
                    border-radius: 12px;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                    padding: 4px;
                }

                .sc-thumb-box img {
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                    transition: transform 0.25s ease;
                }

                .sc-thumb-box:hover img {
                    transform: scale(1.15);
                }

                .sc-cat-title {
                    font-weight: 600;
                    font-size: 0.95rem;
                    color: #0f172a;
                }

                /* ACTION BUTTONS */
                .sc-action-btn {
                    width: 36px;
                    height: 36px;
                    border-radius: 10px;
                    border: none;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.95rem;
                    cursor: pointer;
                    text-decoration: none;
                    transition: all 0.2s ease;
                    margin: 0 3px;
                }

                .sc-btn-edit {
                    background: #fef3c7;
                    color: #d97706;
                }

                .sc-btn-edit:hover {
                    background: #d97706;
                    color: white;
                }

                .sc-btn-del {
                    background: #fee2e2;
                    color: #dc2626;
                }

                .sc-btn-del:hover {
                    background: #dc2626;
                    color: white;
                }
            `}</style>

            <AdminSidebar />
            <main className="main-content p-0">
                <AdminNavbar title="ALL CATEGORIES" />
                <div className="sc-container px-4 py-2">
                    <div className="sc-inv-header">
                        <div className="sc-inv-header-text">
                            <h2 className="sc-inv-title">Category Catalog</h2>
                            <p className="sc-inv-subtitle">
                                Organize timepiece classifications, manage catalog structure, and maintain product categories with precision.
                            </p>
                        </div>
                        <Link to="/addcategory" className="sc-inv-add-btn">
                            <i className="bi bi-plus-lg"></i> ADD CATEGORY
                        </Link>
                    </div>

                    {/* Main Category Table Card */}
                    <div className="sc-card">
                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                                <p className="mt-2 text-muted fw-semibold" style={{ fontSize: '0.9rem' }}>
                                    Fetching categories catalog...
                                </p>
                            </div>
                        ) : category.length === 0 ? (
                            <div className="text-center py-5">
                                <i className="bi bi-folder-x text-muted" style={{ fontSize: '3rem' }}></i>
                                <h5 className="mt-3 text-dark fw-bold">No Categories Found</h5>
                                <p className="text-muted" style={{ fontSize: '0.88rem' }}>
                                    No categories currently in catalog. Click "ADD CATEGORY" to create one.
                                </p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="sc-table">
                                    <thead>
                                        <tr>
                                            <th>SR NO</th>
                                            <th>IMAGE</th>
                                            <th>CATEGORY NAME</th>
                                            <th className="text-end">ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {category.map((c, index) => (
                                            <tr key={c._id}>
                                                <td className="text-start">
                                                    <div className="sc-sr-pill">{index + 1}</div>
                                                </td>
                                                <td className="text-start">
                                                    <div className="sc-thumb-box">
                                                        <img
                                                            src={c.category_pic || 'https://via.placeholder.com/60?text=Category'}
                                                            alt={c.category_name}
                                                            onError={(e) => {
                                                                e.target.src = 'https://via.placeholder.com/60?text=Category';
                                                            }}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="text-start">
                                                    <span className="sc-cat-title">{c.category_name}</span>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center justify-content-end gap-1">
                                                        <Link
                                                            to={`/editcategory/${c._id}`}
                                                            className="sc-action-btn sc-btn-edit"
                                                            title="Edit Category"
                                                        >
                                                            <i className="bi bi-pencil-square"></i>
                                                        </Link>
                                                        <button
                                                            className="sc-action-btn sc-btn-del"
                                                            onClick={() => deleteCategory(c._id, c.category_name)}
                                                            title="Delete Category"
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                <AdminFooter />
            </main>
        </>
    );
}
