import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import axios from 'axios';
import Header from './Header';

export default function Category() {
    const [category, setCategory] = useState([]);

    const getCategory = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/category');
            setCategory(res.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        getCategory();
    }, []);

    return (
        <div>
            <Header/>

            {/* Embedded styles for category cards */}
            <style>{`
                .cat-card-item {
                    transition: transform 0.35s ease, box-shadow 0.35s ease;
                }
                .cat-card-item:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 35px rgba(11, 26, 51, 0.14) !important;
                }
                .cat-card-item:hover img {
                    transform: scale(1.08);
                }
            `}</style>

            {/* All Categories Section */}
            <section className="py-5 bg-blue-pale">
                <div className="container py-4">
                    <div className="row text-center mb-5">
                        <div className="col-lg-8 mx-auto">
                            <h2 className="section-title section-title-center">All Watch Categories</h2>
                            <p className="text-secondary mt-3">Showing {category.length} curated categories</p>
                        </div>
                    </div>

                    {category.length === 0 ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="mt-3 text-muted">Loading categories...</p>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {category.map((c, key) => (
                                <div className="col-lg-3 col-md-4 col-sm-6" key={c._id || key}>
                                    <Link to={`/shop?category=${encodeURIComponent(c._id || c.category_name)}`} className="text-decoration-none">
                                        <div className="card border-0 rounded-4 shadow-sm overflow-hidden h-100 cat-card-item bg-white">
                                            <div
                                                style={{ height: '220px', overflow: 'hidden', background: '#ffffff' }}
                                                className="d-flex align-items-center justify-content-center p-3"
                                            >
                                                <img
                                                    className="card-img-top w-100 h-100"
                                                    src={c.category_pic || 'https://via.placeholder.com/300x200?text=Category'}
                                                    alt={c.category_name}
                                                    style={{ objectFit: 'contain', transition: 'transform 0.4s ease' }}
                                                />
                                            </div>
                                            <div className="card-body text-center p-4 border-top">
                                                <h5 className="card-title fw-bold text-navy mb-2" style={{ fontSize: '1.15rem' }}>
                                                    {c.category_name}
                                                </h5>
                                                <span className="btn btn-navy rounded-pill px-4 py-2 mt-2 w-100 fw-semibold" style={{ fontSize: '0.88rem' }}>
                                                    Explore Watches <i className="bi bi-arrow-right ms-1"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
}
