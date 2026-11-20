import React, { useState } from 'react';
import './User.css';
import Footer from './Footer';
import axios from 'axios';
import Header from './Header';

export default function Contact() {
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        phone: "",
        inquiry_subject: "General Inquiry",
        message: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

        setSuccess("");
    };

    const validate = () => {
        const newErrors = {};

        const nameRegex = /^[A-Za-z ]{3,50}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[6-9][0-9]{9}$/;

        if (!formData.fullname.trim()) {
            newErrors.fullname = "Name is required";
        } else if (!nameRegex.test(formData.fullname.trim())) {
            newErrors.fullname = "Enter a valid name";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = "Enter a valid email address";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!phoneRegex.test(formData.phone.trim())) {
            newErrors.phone = "Enter a valid 10 digit phone number";
        }

        if (!formData.inquiry_subject || !formData.inquiry_subject.trim()) {
            newErrors.inquiry_subject = "Inquiry subject is required";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        } else if (formData.message.trim().length < 10) {
            newErrors.message = "Message must be at least 10 characters";
        } else if (formData.message.trim().length > 500) {
            newErrors.message = "Message cannot exceed 500 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccess("");

        if (!validate()) {
            return;
        }

        try {
            setLoading(true);

            const res = await axios.post(
                "http://localhost:5000/api/contact",
                formData
            );

            setSuccess(
                res.data.message || "Your message has been sent successfully!"
            );

            setFormData({
                fullname: "",
                email: "",
                phone: "",
                inquiry_subject: "General Inquiry",
                message: ""
            });

            setErrors({});
        } catch (error) {
            setSuccess("");

            if (error.response) {
                setErrors({
                    submit:
                        error.response.data.message ||
                        "Unable to send your message. Please try again."
                });
            } else {
                setErrors({
                    submit:
                        "Server is not connected. Please try again later."
                });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Header />

            {/* Contact Page Header Banner */}
            <div className="contact-header-banner mb-5">
                <div className="container text-start text-md-center">
                    <span className="text-uppercase text-blue fw-bold small tracking-wider font-nav">ChronoVault Boutiques & Support</span>
                    <h1 className="font-heading display-6 fw-bold text-navy mt-1 mb-2">Contact Concierge & Flagship Boutique</h1>
                    <p className="text-secondary font-nav mx-auto mb-0" style={{ maxWidth: '680px', fontSize: '1.02rem', lineHeight: '1.6' }}>
                        Have questions about a timepiece movement, strap sizing, custom order, or boutique appointment? Our horology specialists are at your service.
                    </p>
                </div>
            </div>

            <div className="container pb-5">
                {success && (
                    <div className="alert alert-success alert-dismissible fade show mx-auto mb-4 shadow-sm text-start" role="alert" style={{ maxWidth: '860px' }}>
                        <i className="bi bi-check-circle-fill me-2"></i> {success}
                    </div>
                )}

                {errors.submit && (
                    <div className="alert alert-danger alert-dismissible fade show mx-auto mb-4 shadow-sm text-start" role="alert" style={{ maxWidth: '860px' }}>
                        <i className="bi bi-exclamation-circle-fill me-2"></i> {errors.submit}
                    </div>
                )}

                <div className="row g-4 g-lg-5">
                    {/* 1. Contact Form Section (Left aligned) */}
                    <div className="col-12 col-lg-9 col-xl-8 mx-auto mb-4 text-start">
                        <div className="p-4 p-md-5 bg-white border rounded-4 shadow-sm text-start">
                            <div className="d-flex align-items-center mb-4 pb-2 text-start">
                                <div className="fs-4 text-blue me-3"><i className="bi bi-send-fill"></i></div>
                                <div className="text-start">
                                    <h4 className="font-heading fw-bold mb-0 text-navy text-start">Send An Inquiry</h4>
                                    <small className="text-muted font-nav d-block text-start">We typically reply within 24 hours.</small>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="text-start">
                                <div className="row g-3">
                                    <div className="col-md-6 mb-3 text-start">
                                        <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">Your Full Name <span className="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            name="fullname"
                                            className={`form-control form-control-lg fs-6 text-start ${errors.fullname ? "is-invalid" : ""}`}
                                            placeholder="e.g. Aarav Mehta"
                                            value={formData.fullname}
                                            onChange={handleChange}
                                            maxLength="50"
                                        />
                                        {errors.fullname && (
                                            <small className="text-danger mt-1 d-block fw-semibold text-start" style={{ fontSize: '0.82rem' }}>
                                                {errors.fullname}
                                            </small>
                                        )}
                                    </div>

                                    <div className="col-md-6 mb-3 text-start">
                                        <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">Email Address <span className="text-danger">*</span></label>
                                        <input
                                            type="email"
                                            name="email"
                                            className={`form-control form-control-lg fs-6 text-start ${errors.email ? "is-invalid" : ""}`}
                                            placeholder="name@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                        {errors.email && (
                                            <small className="text-danger mt-1 d-block fw-semibold text-start" style={{ fontSize: '0.82rem' }}>
                                                {errors.email}
                                            </small>
                                        )}
                                    </div>
                                </div>

                                <div className="row g-3">
                                    <div className="col-md-6 mb-3 text-start">
                                        <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">Phone Number <span className="text-danger">*</span></label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className={`form-control form-control-lg fs-6 text-start ${errors.phone ? "is-invalid" : ""}`}
                                            placeholder="10 digit mobile number"
                                            value={formData.phone}
                                            maxLength="10"
                                            onChange={(e) => {
                                                const value = e.target.value.replace(/\D/g, "");
                                                if (value.length <= 10) {
                                                    handleChange({
                                                        target: {
                                                            name: "phone",
                                                            value: value
                                                        }
                                                    });
                                                }
                                            }}
                                        />
                                        {errors.phone && (
                                            <small className="text-danger mt-1 d-block fw-semibold text-start" style={{ fontSize: '0.82rem' }}>
                                                {errors.phone}
                                            </small>
                                        )}
                                    </div>

                                    <div className="col-md-6 mb-3 text-start">
                                        <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">Subject <span className="text-danger">*</span></label>
                                        <select
                                            name="inquiry_subject"
                                            className={`form-select form-select-lg fs-6 text-start ${errors.inquiry_subject ? "is-invalid" : ""}`}
                                            value={formData.inquiry_subject}
                                            onChange={handleChange}
                                        >
                                            <option value="General Inquiry">General Product Inquiry</option>
                                            <option value="Watch Servicing">Watch Servicing & Maintenance</option>
                                            <option value="Order Status">Order Status & Delivery</option>
                                            <option value="Boutique Appointment">Schedule Boutique Appointment</option>
                                        </select>
                                        {errors.inquiry_subject && (
                                            <small className="text-danger mt-1 d-block fw-semibold text-start" style={{ fontSize: '0.82rem' }}>
                                                {errors.inquiry_subject}
                                            </small>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-4 text-start">
                                    <label className="form-label font-nav small fw-bold text-uppercase text-navy text-start d-block">Message <span className="text-danger">*</span></label>
                                    <textarea
                                        name="message"
                                        className={`form-control form-control-lg fs-6 text-start ${errors.message ? "is-invalid" : ""}`}
                                        rows="4"
                                        placeholder="How can our concierge assist you today?"
                                        value={formData.message}
                                        onChange={handleChange}
                                        maxLength="500"
                                    ></textarea>
                                    {errors.message && (
                                        <small className="text-danger mt-1 d-block fw-semibold text-start" style={{ fontSize: '0.82rem' }}>
                                            {errors.message}
                                        </small>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-navy w-100 py-3 font-nav text-uppercase tracking-wider fw-bold text-white rounded-3 shadow-sm"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status"></span> Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-send-fill me-2"></i> Submit Inquiry
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* 2. Store Locator & Hours Section */}
                    <div className="col-12 col-lg-12 mb-5 text-start">
                        <div className="row g-4 align-items-stretch">
                            {/* Left Side: Showroom Image */}
                            <div className="col-lg-6">
                                <div className="position-relative h-100 rounded-4 overflow-hidden shadow-sm" style={{ minHeight: '380px' }}>
                                    <img src="/img/contact1.jpg" alt="ChronoVault Flagship Boutique" className="w-100 h-100 object-fit-cover" />
                                </div>
                            </div>

                            {/* Right Side: Heading + Location & Hours Cards */}
                            <div className="col-lg-6 d-flex flex-column justify-content-between text-start">
                                <div className="text-start">
                                    {/* Heading */}
                                    <div className="d-flex align-items-center mb-4 text-start">
                                        <div className="fs-4 text-blue me-3"><i className="bi bi-building"></i></div>
                                        <div className="text-start">
                                            <h4 className="font-heading fw-bold mb-0 text-navy text-start">Flagship Boutique & Visiting Hours</h4>
                                            <small className="text-muted font-nav d-block text-start">Experience our horology showroom in person</small>
                                        </div>
                                    </div>

                                    <div className="row g-3 mb-3">
                                        {/* Location Card */}
                                        <div className="col-md-6">
                                            <div className="p-4 bg-white border rounded-3 h-100 shadow-sm text-start">
                                                <h6 className="font-nav text-uppercase small fw-bold text-navy mb-2 text-start">
                                                    <i className="bi bi-geo-alt-fill text-blue me-2"></i> Boutique Address
                                                </h6>
                                                <p className="text-navy small mb-1 fw-bold text-start">ChronoVault Store</p>
                                                <p className="text-muted small mb-2 text-start">101, Luxury Avenue, Vesu, Surat, Gujarat 395007</p>
                                                <p className="text-muted small mb-0 text-start"><i className="bi bi-telephone-fill me-1 text-blue"></i> Tel: +91 80000 55555</p>
                                            </div>
                                        </div>

                                        {/* Hours Card */}
                                        <div className="col-md-6">
                                            <div className="p-4 bg-white border rounded-3 h-100 shadow-sm text-start">
                                                <h6 className="font-nav text-uppercase small fw-bold text-navy mb-2 text-start">
                                                    <i className="bi bi-clock-fill text-blue me-2"></i> Visiting Hours
                                                </h6>
                                                <ul className="list-unstyled text-secondary small mb-0 text-start">
                                                    <li className="d-flex justify-content-between py-1 border-bottom"><span>Mon - Fri:</span> <strong className="text-navy">10 AM - 7 PM</strong></li>
                                                    <li className="d-flex justify-content-between py-1 border-bottom"><span>Saturday:</span> <strong className="text-navy">10 AM - 6 PM</strong></li>
                                                    <li className="d-flex justify-content-between py-1"><span>Sunday:</span> <strong className="text-navy fw-bold">Private Appt</strong></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* 24/7 Concierge Banner */}
                                <div className="p-3 p-md-4 bg-white border rounded-3 shadow-sm text-start" style={{ borderColor: 'rgba(59, 120, 212, 0.35)' }}>
                                    <div className="d-flex align-items-center text-start">
                                        <div className="fs-3 text-blue me-3"><i className="bi bi-headset"></i></div>
                                        <div className="text-start">
                                            <h6 className="font-nav text-uppercase small fw-bold text-navy mb-1 text-start">24/7 Horology Concierge Desk</h6>
                                            <p className="small text-muted mb-0 text-start">Our horology specialists are available for live phone consultations & orders 24 hours a day, 7 days a week.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. FAQ Section */}
                <div id="faq" className="mt-5 pt-4 text-center">
                    <div className="text-center mb-4">
                        <span className="text-uppercase text-blue fw-bold small tracking-wider font-nav d-block text-center">Help Center</span>
                        <h4 className="font-heading fw-bold text-navy mt-1 text-center">Frequently Asked Questions</h4>
                    </div>

                    <div className="accordion faq-accordion mx-auto" id="faqAccordion" style={{ maxWidth: '860px' }}>
                        <div className="accordion-item shadow-sm border mb-3 rounded-3 overflow-hidden text-start">
                            <h2 className="accordion-header text-start" id="faq1">
                                <button className="accordion-button collapsed font-nav fw-medium py-3 text-start" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1">
                                    <i className="bi bi-patch-check-fill text-blue me-2"></i> Are all watches guaranteed 100% authentic?
                                </button>
                            </h2>
                            <div id="collapse1" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body text-secondary small leading-relaxed text-start">
                                    Yes, absolutely. ChronoVault sources all timepieces directly from authorized brand distributors and certified manufacture partners. Each watch ships with its original serial numbers, box, and stamped manufacturer warranty card.
                                </div>
                            </div>
                        </div>

                        <div className="accordion-item shadow-sm border mb-3 rounded-3 overflow-hidden text-start">
                            <h2 className="accordion-header text-start" id="faq2">
                                <button className="accordion-button collapsed font-nav fw-medium py-3 text-start" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2">
                                    <i className="bi bi-truck text-blue me-2"></i> What is your shipping policy?
                                </button>
                            </h2>
                            <div id="collapse2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body text-secondary small leading-relaxed text-start">
                                    We offer complimentary insured express shipping on all orders over ₹5,000. Packages are shipped via insured express courier with required signature verification upon delivery.
                                </div>
                            </div>
                        </div>

                        <div className="accordion-item shadow-sm border mb-3 rounded-3 overflow-hidden text-start">
                            <h2 className="accordion-header text-start" id="faq3">
                                <button className="accordion-button collapsed font-nav fw-medium py-3 text-start" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3">
                                    <i className="bi bi-shield-check text-blue me-2"></i> How does the 2-Year International Warranty work?
                                </button>
                            </h2>
                            <div id="collapse3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body text-secondary small leading-relaxed text-start">
                                    Every timepiece purchased includes a comprehensive 2-year movement warranty. Should your watch experience any mechanical defects, our master watchmakers will service or replace the movement free of charge.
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
