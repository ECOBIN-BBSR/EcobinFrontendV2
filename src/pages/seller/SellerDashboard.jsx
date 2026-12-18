
import { useEffect, useMemo, useState } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { useAuth } from "../../context/AuthContext";
import { getProductsByUser } from "../../services/productService";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import "../../Styles/seller/seller-dashboard.css";

// CATEGORY COLORS
const categoryColors = [
  "#075c38",
  "#26764f",
  "#428b64",
  "#5ba77b",
  "#80c397",
  "#a9dbb8",
];

// EXTRACT PRODUCTS FROM API RESPONSE
const getProductList = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.products)) return response.products;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.content)) return response.content;

  return [];
};

// DEMO DATA FOR PRESENTATION ONLY

const demoSalesData = [
  { month: "Jul", revenue: 12000 },
  { month: "Aug", revenue: 18000 },
  { month: "Sep", revenue: 16000 },
  { month: "Oct", revenue: 25000 },
  { month: "Nov", revenue: 22000 },
  { month: "Dec", revenue: 34000 },
];

const demoTopProducts = [
  { name: "Used Laptops", units: 14 },
  { name: "Mobile Components", units: 11 },
  { name: "Computer RAM", units: 9 },
  { name: "Circuit Boards", units: 7 },
  { name: "Battery Packs", units: 5 },
];

// SELLER DASHBOARD COMPONENT

function SellerDashboard() {
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH SELLER PRODUCTS FROM BACKEND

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

  // FILTER ACTIVE PRODUCTS

  const activeProducts = useMemo(() => {
    return products.filter((product) => {
      const status = String(product.status || "").toUpperCase();

      return ["AVAILABLE", "ACTIVE", "APPROVED"].includes(status);
    });
  }, [products]);

  // CALCULATE CATEGORY DISTRIBUTION FROM LIVE API DATA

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

  // DASHBOARD STATISTICS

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

  // DOWNLOAD FULL DASHBOARD AS PDF

  const downloadPDF = async () => {
    const dashboard = document.getElementById("seller-dashboard");

    if (!dashboard) return;

    try {
      const canvas = await html2canvas(dashboard, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const image = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imageHeight = (canvas.height * pageWidth) / canvas.width;

      let heightLeft = imageHeight;
      let position = 0;

      pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);

      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imageHeight;

        pdf.addPage();
        pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);

        heightLeft -= pageHeight;
      }

      pdf.save("EcoBin-Seller-Dashboard.pdf");
    } catch (err) {
      console.error("PDF download failed:", err);
      alert("Unable to download PDF. Please try again.");
    }
  };

  // EXPORT SELLER PRODUCTS AS CSV

  const downloadCSV = (data, filename) => {
    if (!data || data.length === 0) {
      alert("No product data available to export.");
      return;
    }

    // Convert product values into CSV-friendly strings
    const headers = Object.keys(data[0]);

    const csvRows = [
      headers.map((header) => `"${header}"`).join(","),

      ...data.map((row) =>
        headers
          .map((header) => {
            const value = row[header];

            const formattedValue =
              value !== null && typeof value === "object"
                ? JSON.stringify(value)
                : String(value ?? "");

            return `"${formattedValue.replace(/"/g, '""')}"`;
          })
          .join(",")
      ),
    ];

    const blob = new Blob(["\uFEFF" + csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // DOWNLOAD INDIVIDUAL CHART AS PNG

  const downloadChartPNG = async (chartId, filename) => {
    const chart = document.getElementById(chartId);

    if (!chart) return;

    try {
      const canvas = await html2canvas(chart, {
        scale: 3,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const link = document.createElement("a");

      link.download = filename;
      link.href = canvas.toDataURL("image/png");

      link.click();
    } catch (err) {
      console.error("Chart download failed:", err);
      alert("Unable to download chart. Please try again.");
    }
  };

  return (
    <div className="seller-dashboard" id="seller-dashboard">

      {/* PAGE HEADER */}

      <div className="seller-page-header">
        <div>
          <h1>Analytics and Impact</h1>
          <p>
            Track your sales, listings and environmental contribution.
          </p>
        </div>

        {/* DOWNLOAD BUTTONS */}

        <div className="dashboard-download-actions">
          <button
            onClick={downloadPDF}
            className="download-btn"
          >
            ↓ Download PDF
          </button>

          <button
            onClick={() =>
              downloadCSV(products, "EcoBin-Seller-Products.csv")
            }
            className="download-btn"
          >
            ↓ Export CSV
          </button>
        </div>
      </div>

      {/* LOADING STATE */}

      {loading && (
        <p>Loading your seller dashboard...</p>
      )}

      {/* ERROR STATE */}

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
                  <p>Monthly revenue trend in INR.</p>
                </div>

                <span className="demo-label">
                  Demo data
                </span>
              </div>

              <div
                className="sales-chart"
                id="sales-overview-chart"
              >
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart
                    data={demoSalesData}
                    margin={{
                      top: 10,
                      right: 12,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#edf1ed"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "#849087",
                        fontSize: 11,
                      }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "#849087",
                        fontSize: 10,
                      }}
                      tickFormatter={(value) =>
                        `₹${value / 1000}k`
                      }
                      width={42}
                    />

                    <Tooltip
                      formatter={(value) => [
                        `₹${Number(value).toLocaleString("en-IN")}`,
                        "Revenue",
                      ]}
                      contentStyle={{
                        borderRadius: "10px",
                        border: "1px solid #e4eae4",
                        fontSize: "12px",
                      }}
                    />

                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#176b48"
                      strokeWidth={3}
                      dot={{
                        r: 4,
                        fill: "#176b48",
                        stroke: "#ffffff",
                        strokeWidth: 2,
                      }}
                      activeDot={{ r: 6 }}
                    />

                  </LineChart>
                </ResponsiveContainer>
              </div>

              <button
                className="chart-download-btn"
                onClick={() =>
                  downloadChartPNG(
                    "sales-overview-chart",
                    "EcoBin-Sales-Overview.png"
                  )
                }
              >
                ↓ Download Chart
              </button>

            </div>

            {/* PRODUCT CATEGORY DISTRIBUTION */}

            <div className="seller-panel category-panel">

              <div className="panel-heading">
                <div>
                  <h3>Product Category Distribution</h3>

                  <p>
                    {products.length} products listed across categories.
                  </p>
                </div>
              </div>

              {categoryData.length > 0 ? (

                <div className="category-content">

                  <div
                    className="category-chart"
                    id="seller-category-chart"
                  >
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
                              fill={
                                categoryColors[
                                  index % categoryColors.length
                                ]
                              }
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

                  {/* CATEGORY LEGEND */}

                  <div className="category-legend">

                    {categoryData.map((category, index) => (
                      <div
                        className="legend-item"
                        key={category.name}
                      >
                        <span
                          className="legend-dot"
                          style={{
                            backgroundColor:
                              categoryColors[
                                index % categoryColors.length
                              ],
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

              <button
                className="chart-download-btn"
                onClick={() =>
                  downloadChartPNG(
                    "seller-category-chart",
                    "EcoBin-Product-Categories.png"
                  )
                }
                disabled={categoryData.length === 0}
              >
                ↓ Download Chart
              </button>

            </div>

            {/* TOP PERFORMING PRODUCTS */}

            <div className="seller-panel top-products-panel">

              <div className="panel-heading">
                <div>
                  <h3>Top Performing Products</h3>
                  <p>Best-selling items by units sold.</p>
                </div>

                <span className="demo-label">
                  Demo data
                </span>
              </div>

              <div className="top-products-list">

                {demoTopProducts.map((product) => (

                  <div
                    className="top-product-item"
                    key={product.name}
                  >

                    <div className="top-product-info">

                      <span>{product.name}</span>

                      <strong>
                        {product.units} units
                      </strong>

                    </div>

                    <div className="top-product-bar">

                      <div
                        className="top-product-progress"
                        style={{
                          width: `${(product.units / 14) * 100}%`,
                        }}
                      />

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* BOTTOM SECTION */}

          <div className="seller-bottom-grid">

            {/* ENVIRONMENTAL IMPACT */}

            <div className="seller-panel impact-panel">

              <div className="impact-heading">
                <h3>Your Environmental Impact</h3>

                <p>
                  Your contribution towards a more sustainable future.
                </p>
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
                Environmental impact data is not yet available through
                the current APIs.
              </p>

            </div>

            {/* RECENT TRANSACTIONS */}

            <div className="seller-panel transactions-panel">

              <div className="transactions-heading">

                <h3>Recent Transactions</h3>

                <span>Latest e-waste orders</span>

              </div>

              <div className="empty-dashboard-message">
                Transaction history will appear here once the relevant
                backend API is available.
              </div>

            </div>

          </div>

        </>
      )}

    </div>
  );
}

export default SellerDashboard;
