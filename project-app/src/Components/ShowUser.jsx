import React, { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import axios from "axios";

export default function ShowUser() {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);

  const getUser = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/user");
      setUser(res.data || []);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <>
      {/* Embedded Custom Styles matching ShowOrder & Reference Image Design */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Cinzel:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

        .su-container {
            max-width: 1320px;
            margin: 0 auto;
            font-family: 'Inter', sans-serif;
            text-align: left !important;
        }

        .su-inv-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-top: 0.8rem;
            margin-bottom: 1.8rem;
            flex-wrap: wrap;
            gap: 1.2rem;
            text-align: left !important;
        }

        .su-inv-header-text {
            flex: 1;
            min-width: 280px;
            text-align: left !important;
        }

        .su-inv-title {
            font-family: 'Cormorant Garamond', 'Cinzel', serif;
            font-size: 2.3rem;
            font-weight: 700;
            color: #0b132a;
            margin: 0 0 0.35rem 0;
            letter-spacing: -0.5px;
            text-align: left !important;
        }

        .su-inv-subtitle {
            font-family: 'Inter', sans-serif;
            font-size: 0.92rem;
            color: #64748b;
            margin: 0;
            line-height: 1.5;
            max-width: 850px;
            text-align: left !important;
        }

        .su-search-box {
            position: relative;
            width: 320px;
        }

        .su-search-box i {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: #64748b;
            font-size: 0.95rem;
        }

        .su-search-input {
            width: 100%;
            height: 42px;
            padding-left: 2.6rem;
            padding-right: 1rem;
            border-radius: 10px;
            border: 1.5px solid #cbd5e1;
            background: #ffffff;
            font-size: 0.88rem;
            color: #0f172a;
            outline: none;
            transition: all 0.2s ease;
        }

        .su-search-input:focus {
            border-color: #0d1527;
            box-shadow: 0 0 0 4px rgba(13, 21, 39, 0.08);
        }

        /* MAIN CARD CONTAINER */
        .su-card {
            background: white;
            border-radius: 22px;
            box-shadow: 0 8px 24px rgba(10, 26, 47, 0.05);
            border: 1px solid #eef3f9;
            overflow: hidden;
            padding: 1.8rem 2rem;
            margin-bottom: 2rem;
            text-align: left !important;
        }

        /* TABLE STYLING */
        .su-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            margin: 0;
            text-align: left !important;
        }

        .su-table th {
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

        .su-table td {
            padding: 1.2rem 1.2rem;
            vertical-align: middle;
            border-bottom: 1px solid #f1f5f9;
            color: #1e293b;
            font-size: 0.88rem;
            font-weight: 400;
            text-align: left !important;
        }

        .su-table tr:last-child td {
            border-bottom: none;
        }

        .su-table tr:hover td {
            background: #f8fafc;
        }

        .su-sr-pill {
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

        .su-avatar-icon {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: #f1f5f9;
            color: #475569;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.85rem;
            border: 1px solid #e2e8f0;
            flex-shrink: 0;
        }
      `}</style>

      <AdminSidebar />
      <main className="main-content p-0">
        <AdminNavbar title="ALL CUSTOMERS" />
        <div className="su-container px-4 py-2">
          {/* Header Banner */}
          <div className="su-inv-header">
            <div className="su-inv-header-text">
              <h2 className="su-inv-title">Customer Accounts</h2>
              <p className="su-inv-subtitle">
                Monitor client accounts, view registered users, track contact details, and manage customer records with precision.
              </p>
            </div>
          </div>

          {/* Main Table Card */}
          <div className="su-card">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2 text-muted fw-semibold" style={{ fontSize: "0.9rem" }}>
                  Fetching customer accounts...
                </p>
              </div>
            ) : user.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-person-x text-muted" style={{ fontSize: "3rem" }}></i>
                <h5 className="mt-3 text-dark fw-bold">No Customers Found</h5>
                <p className="text-muted" style={{ fontSize: "0.88rem" }}>
                  No customer accounts have been registered yet.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="su-table">
                  <thead>
                    <tr>
                      <th>SR NO</th>
                      <th>USERNAME</th>
                      <th>EMAIL</th>
                      <th>CONTACT NO</th>
                    </tr>
                  </thead>
                  <tbody>
                    {user.map((u, key) => (
                      <tr key={u._id || key}>
                        {/* SR NO */}
                        <td className="text-start">
                          <div className="su-sr-pill">{key + 1}</div>
                        </td>

                        {/* USERNAME */}
                        <td className="text-start">
                          <div className="d-flex align-items-center gap-2">
                            <div className="su-avatar-icon">
                              <i className="bi bi-person-fill"></i>
                            </div>
                            <span className="fw-bold text-dark" style={{ fontSize: "0.88rem" }}>
                              {u.username || u.name || "Customer"}
                            </span>
                          </div>
                        </td>

                        {/* EMAIL */}
                        <td className="text-start text-secondary" style={{ fontSize: "0.88rem" }}>
                          {u.email || "N/A"}
                        </td>

                        {/* CONTACT NO */}
                        <td className="text-start fw-bold text-dark" style={{ fontSize: "0.88rem" }}>
                          {u.mobileno || u.phone || u.contactno || "N/A"}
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