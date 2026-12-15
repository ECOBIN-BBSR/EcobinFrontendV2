
import { useEffect, useMemo, useState } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import { useAuth } from "../../context/AuthContext";
import { getProductsByUser } from "../../services/productService";

import "../../Styles/seller/seller-dashboard.css";

const categoryColors = [
  "#075c38",
  "#26764f",
  "#428b64",
  "#5ba77b",
  "#80c397",
  "#a9dbb8",
];

const getProductList = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.products)) return response.products;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.content)) return response.content;

  return [];
};

function SellerDashboard() {
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      if (!user?.userId) {
        setError("Seller information is unavailable.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await getProductsByUser(user.userId);
        const productList = getProductList(response);

        if (isMounted) {
          setProducts(productList);
        }

        console.log("SELLER PRODUCTS:", productList);
      } catch (err) {
        console.error("Error fetching seller products:", err);

        if (isMounted) {
          setError(
  err.response?.status === 401
    ? "Authentication required. Please log in again."
    : err.response?.status === 403
    ? "You don't have permission to view these products."
    : "Unable to load your products. Please try again later."
);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [user?.userId]);

  const activeProducts = useMemo(() => {
    return products.filter((product) => {
      const status = String(product.status || "").toUpperCase();

      return ["AVAILABLE", "ACTIVE", "APPROVED"].includes(status);
    });
  }, [products]);

  const categoryData = useMemo(() => {
    const counts = {};

    products.forEach((product) => {
      const category =
        typeof product.category === "string"
          ? product.category
          : product.category?.name;

      if (category) {
        counts[category] = (counts[category] || 0) + 1;
      }
    });

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [products]);

  const stats = [
    {
      title: "Total Products Listed",
      value: products.length,
      note: "Your total product listings.",
      icon: "▣",
    },
    {
      title: "Products Sold",
      value: "—",
      note: "Sales data not available yet.",
      icon: "♙",
    },
    {
      title: "Total Revenue",
      value: "—",
      note: "Transaction data not available yet.",
      icon: "₹",
    },
    {
      title: "Active Listings",
      value: activeProducts.length,
      note: "Currently active products.",
      icon: "☑",
    },
  ];

  return (
    <div className="seller-dashboard">

      {/* PAGE HEADER */}
      <div className="seller-page-header">
        <div>
          <h1>Analytics and Impact</h1>
          <p>Track your sales, listings and environmental contribution.</p>
        </div>
      </div>

      {loading && (
        <p>Loading your seller dashboard...</p>
      )}

      {error && (
        <div className="seller-error">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* STAT CARDS */}
          <div className="seller-stats-grid">
            {stats.map((stat) => (
              <div className="seller-stat-card" key={stat.title}>
                <div className="stat-top">
                  <span>{stat.title}</span>
                  <div className="stat-icon">{stat.icon}</div>
                </div>

                <h2>{stat.value}</h2>
                <p>{stat.note}</p>
              </div>
            ))}
          </div>

          {/* ANALYTICS SECTION */}
          <div className="seller-analytics-grid">

            {/* SALES OVERVIEW */}
            <div className="seller-panel sales-panel">
              <div className="panel-heading">
                <div>
                  <h3>Sales Overview</h3>
                  <p>Revenue generated from your sales.</p>
                </div>
              </div>

              <div className="sales-chart">
                <p className="empty-dashboard-message">
                  Sales history will appear here when transaction data is available.
                </p>
              </div>
            </div>

            {/* CATEGORY DISTRIBUTION */}
            <div className="seller-panel category-panel">
              <div className="panel-heading">
                <div>
                  <h3>Product Category Distribution</h3>
                  <p>{products.length} products listed across categories.</p>
                </div>
              </div>

              {categoryData.length > 0 ? (
                <div className="category-content">
                  <div className="category-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius="62%"
                          outerRadius="88%"
                          paddingAngle={2}
                          stroke="none"
                        >
                          {categoryData.map((category, index) => (
                            <Cell
                              key={category.name}
                              fill={categoryColors[index % categoryColors.length]}
                            />
                          ))}
                        </Pie>

                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>

                    <div className="donut-center">
                      <strong>{products.length}</strong>
                      <span>Products</span>
                    </div>
                  </div>

                  <div className="category-legend">
                    {categoryData.map((category, index) => (
                      <div className="legend-item" key={category.name}>
                        <span
                          className="legend-dot"
                          style={{
                            backgroundColor:
                              categoryColors[index % categoryColors.length],
                          }}
                        />

                        <span className="legend-name">
                          {category.name}
                        </span>

                        <strong>{category.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="empty-dashboard-message">
                  No product category information available.
                </p>
              )}
            </div>

            {/* TOP PRODUCTS */}
            <div className="seller-panel top-products-panel">
              <div className="panel-heading">
                <div>
                  <h3>Top Performing Products</h3>
                  <p>Best-selling items by units sold.</p>
                </div>
              </div>

              <p className="empty-dashboard-message">
                Product sales data will appear here when available.
              </p>
            </div>
          </div>

          {/* BOTTOM SECTION */}
          <div className="seller-bottom-grid">

            {/* ENVIRONMENTAL IMPACT */}
            <div className="seller-panel impact-panel">
              <div className="impact-heading">
                <h3>Your Environmental Impact</h3>
                <p>Your contribution towards a more sustainable future.</p>
              </div>

              <div className="impact-list">
                <div className="impact-item">
                  <span>♻</span>
                  <p>E-waste Reused</p>
                  <strong>—</strong>
                </div>

                <div className="impact-item">
                  <span>♧</span>
                  <p>Devices Given a Second Life</p>
                  <strong>—</strong>
                </div>

                <div className="impact-item">
                  <span>◉</span>
                  <p>E-waste Diverted from Disposal</p>
                  <strong>—</strong>
                </div>
              </div>

              <p className="impact-data-note">
                Environmental impact data is not yet available through the current APIs.
              </p>
            </div>

            {/* RECENT TRANSACTIONS */}
            <div className="seller-panel transactions-panel">
              <div className="transactions-heading">
                <h3>Recent Transactions</h3>
                <span>Latest e-waste orders</span>
              </div>

              <div className="empty-dashboard-message">
                Transaction history will appear here once the relevant backend API is available.
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default SellerDashboard;
