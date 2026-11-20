import React, { useState, useEffect } from 'react';
import './User.css';
import Header from './Header';
import Footer from './Footer';

export default function About() {
    const quotes = [
        {
            quote: "WE EXCEL IN BLENDING TIMELESS ELEGANCE WITH STYLE, CRAFTING EXQUISITE DESIGNS",
            author: "Aarav Mehta - Consumer"
        },
        {
            quote: "OUR COMMITMENT TO QUALITY ENSURES EACH PIECE IS FOR ALL OCCASIONS",
            author: "Priya Sharma - Consumer"
        },
        {
            quote: "INNOVATION AND CRAFTSMANSHIP DEFINE OUR APPROACH, BRINGING DREAMS TO LIFE",
            author: "Vikram Malhotra - Consumer"
        },
        {
            quote: "WE TAKE PRIDE IN OUR UNIQUE DESIGNS, WHICH MERGE TRADITION AND MODERNITY",
            author: "Ananya Patel - Consumer"
        }
    ];

    const [activeQuote, setActiveQuote] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveQuote((prev) => (prev + 1) % quotes.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [quotes.length]);

    return (
        <div>
            <Header />

            {/* About Us Page Header Banner */}
            <div className="about-header-banner mb-5">
                <div className="container text-center">
                    <span className="text-uppercase text-blue fw-bold small tracking-wider">Established 2026</span>
                    <h1 className="font-heading display-4 fw-bold mb-3 mt-1 text-navy">The Art of Fine Watchmaking</h1>
                    <p className="lead text-secondary mx-auto mb-0" style={{ maxWidth: '700px', fontSize: '1.1rem', lineHeight: '1.6' }}>
                        ChronoVault was founded on a singular passion: bringing world-class mechanical precision and haute horology directly to watch collectors and enthusiasts.
                    </p>
                </div>
            </div>

            <div className="container pb-5">
                {/* Philosophy & Heritage Section */}
                <div className="row align-items-center g-5 mb-5 pb-lg-4">
                    <div className="col-lg-6">
                        <img 
                            src="/img/about1.jpg" 
                            alt="Horology Craft" 
                            className="img-fluid rounded-4 shadow-md w-100" 
                            style={{ objectFit: 'cover', maxHeight: '480px' }} 
                        />
                    </div>
                    <div className="col-lg-6 text-start">
                        <span className="text-uppercase text-blue small fw-bold tracking-wider d-block text-start">Our Philosophy</span>
                        <h2 className="font-heading fs-2 mb-3 mt-1 fw-bold text-navy text-start">Precision Engineering Meets Timeless Design</h2>
                        <p className="text-secondary leading-relaxed mb-4 text-start" style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>
                            Every timepiece in our catalog is rigorously authenticated and hand-inspected by certified watchmakers. From self-winding automatic rotors and balance wheels to sapphire crystal casings and hand-stitched Italian leather straps, we ensure that every second counts.
                        </p>
                        <div className="row g-3">
                            <div className="col-6">
                                <div className="about-stat-card text-start">
                                    <div className="fs-2 fw-bold text-navy font-nav">10,000+</div>
                                    <small className="text-muted text-uppercase font-nav fw-semibold d-block" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Timepieces Delivered</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="about-stat-card text-start">
                                    <div className="fs-2 fw-bold text-navy font-nav">100%</div>
                                    <small className="text-muted text-uppercase font-nav fw-semibold d-block" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Authentic Guarantee</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Craftsmanship Pillars Section */}
                <div className="text-center mt-5 pt-4 mb-5">
                    <span className="text-uppercase text-blue fw-bold small tracking-wider">Why Choose ChronoVault</span>
                    <h2 className="font-heading fs-2 fw-bold text-navy mt-1">Our Pillars of Excellence</h2>
                </div>

                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-gem"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2">Uncompromising Quality</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Direct partnerships with Swiss and Japanese manufacture houses ensuring genuine provenance.</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-tools"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2">Master Servicing</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>In-house watchmakers dedicated to movement calibration, pressure testing, and care.</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-shield-check"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2">VIP Concierge</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Personalized consultation for new collectors, vintage watch enthusiasts, and gift givers.</p>
                        </div>
                    </div>
                </div>

                {/* Quotes / Testimonials Carousel Section */}
                <div className="quotes-carousel-section mt-5 pt-4 mb-2">
                    <div id="aboutQuotesCarousel" className="carousel slide position-relative rounded-4 overflow-hidden shadow-lg">
                        {/* Background Overlay Image */}
                        <div 
                            className="about-quote-overlay"
                            style={{ background: "linear-gradient(135deg, rgba(11, 26, 51, 0.82) 0%, rgba(11, 26, 51, 0.92) 100%), url('/img/about2.jpg') center/cover no-repeat" }}
                        ></div>

                        <div className="carousel-inner text-center py-5 px-4 px-md-5 position-relative text-white" style={{ zIndex: 2, minHeight: '270px' }}>
                            {quotes.map((item, idx) => (
                                <div key={idx} className={`carousel-item ${idx === activeQuote ? 'active' : ''}`}>
                                    <div className="fs-1 text-info mb-3" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                                        <i className="bi bi-quote"></i>
                                    </div>
                                    <h4 className="font-heading fw-bold text-uppercase text-white mx-auto mb-3" style={{ maxWidth: '820px', letterSpacing: '0.03em', lineHeight: '1.6', fontSize: '1.25rem', textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)' }}>
                                        "{item.quote}"
                                    </h4>
                                    <p className="font-nav text-info small fw-semibold text-uppercase tracking-wider mb-2" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                                        {item.author}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Carousel Indicators */}
                        <div className="carousel-indicators position-relative mb-4" style={{ zIndex: 2 }}>
                            {quotes.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setActiveQuote(idx)}
                                    className={idx === activeQuote ? 'active' : ''}
                                    aria-current={idx === activeQuote ? 'true' : 'false'}
                                    aria-label={`Slide ${idx + 1}`}
                                ></button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* The Watch Advantages Section */}
                <div className="text-center mt-5 pt-4 mb-5">
                    <span className="text-uppercase text-blue fw-bold small tracking-wider">ChronoVault Distinction</span>
                    <h2 className="font-heading fs-2 fw-bold text-navy mt-1">The Watch Advantages</h2>
                </div>

                <div className="row g-4">
                    {/* Advantage 1 */}
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-gem"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2">Sapphire Crystal Glass</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Virtually unscratchable synthetic sapphire crystal featuring double-sided anti-reflective coating for crystal-clear legibility.</p>
                        </div>
                    </div>

                    {/* Advantage 2 */}
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-arrow-repeat"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2">Automatic Kinetic Rotors</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Self-winding mechanical movements powered naturally by your daily wrist motion, completely eliminating battery replacements.</p>
                        </div>
                    </div>

                    {/* Advantage 3 */}
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-shield-lock"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2"><span className="fw-bold">316L</span> Surgical Stainless Steel</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Ultra-durable, corrosion-resistant surgical grade stainless steel casings hand-polished with alternating satin and mirror finishes.</p>
                        </div>
                    </div>

                    {/* Advantage 4 */}
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-water"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2"><span className="fw-bold">100M</span> Water Resistance</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Precision-machined screw-down crowns and double gasket seals designed for swimming, water sports, and daily active wear.</p>
                        </div>
                    </div>

                    {/* Advantage 5 */}
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-compass"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2">Swiss & Japanese Precision</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Regulated by master horologists with high-frequency balance wheel oscillations ensuring certified timekeeping precision.</p>
                        </div>
                    </div>

                    {/* Advantage 6 */}
                    <div className="col-md-4">
                        <div className="about-pillar-card text-center h-100">
                            <div className="fs-1 text-blue mb-3"><i className="bi bi-award"></i></div>
                            <h5 className="font-heading fw-bold text-navy mb-2">Hand-Crafted Leather & Straps</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>Top-grain Italian leather straps and solid steel link bracelets with micro-adjustable luxury deployment butterfly clasps.</p>
                        </div>
                    </div>
                </div>

            </div>

            <Footer />
        </div>
    );
}
