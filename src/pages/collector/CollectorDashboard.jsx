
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
import { getAllProducts } from "../../services/productService";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import "../../Styles/collector/collector-dashboard.css";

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

// DEMO DATA FOR PRESENTATION ONLY

const demoCollectionData = [
  { month: "Jul", pickups: 5 },
  { month: "Aug", pickups: 8 },
  { month: "Sep", pickups: 6 },
  { month: "Oct", pickups: 12 },
  { month: "Nov", pickups: 10 },
  { month: "Dec", pickups: 16 },
];

const demoBids = [
  { name: "Used Laptop", amount: "₹4,500", status: "Pending" },
  { name: "Desktop Components", amount: "₹2,800", status: "Accepted" },
  { name: "Old Batteries", amount: "₹1,200", status: "Rejected" },
];

const demoPickups = [
  {
    name: "Laptop Collection",
    location: "Bhubaneswar",
    date: "20 Dec 2026",
    status: "Upcoming",
  },
  {
    name: "Electronic Components",
    location: "Bhubaneswar",
    date: "22 Dec 2026",
    status: "Upcoming",
  },
];

function CollectorDashboard() {
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH AVAILABLE PRODUCTS

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllProducts();
        const productList = getProductList(response);

        if (isMounted) {
          setProducts(productList);
        }
      } catch (err) {
        console.error("Error fetching available products:", err);

        if (isMounted) {
          setError(
            err.response?.status === 401
              ? "Authentication required. Please log in again."
              : err.response?.status === 403
              ? "You don't have permission to view listings."
              : "Unable to load available products."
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

  // FILTER AVAILABLE LISTINGS

  const availableProducts = useMemo(() => {
    return products.filter((product) => {
      const status = String(product.status || "").toUpperCase();

      return ["AVAILABLE", "ACTIVE", "APPROVED"].includes(status);
    });
  }, [products]);

  // CATEGORY DISTRIBUTION

  const categoryData = useMemo(() => {
    const counts = {};

    availableProducts.forEach((product) => {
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
  }, [availableProducts]);

  // DASHBOARD STATISTICS

  const stats = [
    {
      title: "Available Listings",
      value: availableProducts.length,
      note: "Products available to explore.",
      icon: "▣",
    },
    {
      title: "Active Bids",
      value: "08",
      note: "Bids awaiting completion.",
      icon: "⚖",
    },
    {
      title: "Upcoming Pickups",
      value: "05",
      note: "Scheduled collections.",
      icon: "🚚",
    },
    {
      title: "Completed Pickups",
      value: "32",
      note: "Successfully collected.",
      icon: "✓",
    },
  ];

  // DOWNLOAD FULL DASHBOARD AS PDF

  const downloadPDF = async () => {
    const dashboard = document.getElementById("collector-dashboard");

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

      pdf.save("EcoBin-Collector-Dashboard.pdf");
    } catch (err) {
      console.error("PDF download failed:", err);
      alert("Unable to download PDF. Please try again.");
    }
  };

  // EXPORT DATA AS CSV

  const downloadCSV = (data, filename) => {
    if (!data || data.length === 0) {
      alert("No data available to export.");
      return;
    }

    const headers = Object.keys(data[0]);

    const csvRows = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map(
            (header) =>
              `"${String(row[header] ?? "").replace(/"/g, '""')}"`
          )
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
    <div className="collector-dashboard" id="collector-dashboard">

      {/* PAGE HEADER */}

      <div className="collector-page-header">
        <div>
          <h1>Collector Dashboard</h1>
          <p>
            Manage your bids, pickups and collection activities.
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
              downloadCSV(demoBids, "EcoBin-Recent-Bids.csv")
            }
            className="download-btn"
          >
            ↓ Export CSV
          </button>
        </div>
      </div>

      {loading && (
        <p>Loading collector dashboard...</p>
      )}

      {error && (
        <div className="collector-error">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>

          {/* STAT CARDS */}

          <div className="collector-stats-grid">
            {stats.map((stat) => (
              <div
                className="collector-stat-card"
                key={stat.title}
              >
                <div className="collector-stat-top">
                  <span>{stat.title}</span>

                  <div className="collector-stat-icon">
                    {stat.icon}
                  </div>
                </div>

                <h2>{stat.value}</h2>
                <p>{stat.note}</p>
              </div>
            ))}
          </div>

          {/* MAIN ANALYTICS */}

          <div className="collector-analytics-grid">

            {/* COLLECTION ACTIVITY */}

            <div className="collector-panel collection-panel">

              <div className="collector-panel-heading">
                <div>
                  <h3>Collection Activity</h3>
                  <p>Monthly completed pickups.</p>
                </div>

                <span className="collector-demo-label">
                  Demo data
                </span>
              </div>

              <div
                className="collector-line-chart"
                id="collection-activity-chart"
              >
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart
                    data={demoCollectionData}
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
                    />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="pickups"
                      name="Pickups"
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
                    "collection-activity-chart",
                    "EcoBin-Collection-Activity.png"
                  )
                }
              >
                ↓ Download Chart
              </button>

            </div>

            {/* PRODUCT CATEGORY DISTRIBUTION */}

            <div className="collector-panel collector-category-panel">

              <div className="collector-panel-heading">
                <div>
                  <h3>Available Product Categories</h3>
                  <p>
                    {availableProducts.length} available listings.
                  </p>
                </div>
              </div>

              {categoryData.length > 0 ? (

                <div className="collector-category-content">

                  <div
                    className="collector-category-chart"
                    id="category-distribution-chart"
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

                    <div className="collector-donut-center">
                      <strong>{availableProducts.length}</strong>
                      <span>Listings</span>
                    </div>
                  </div>

                  <div className="collector-category-legend">
                    {categoryData.map((category, index) => (
                      <div
                        className="collector-legend-item"
                        key={category.name}
                      >
                        <span
                          className="collector-legend-dot"
                          style={{
                            backgroundColor:
                              categoryColors[
                                index % categoryColors.length
                              ],
                          }}
                        />

                        <span className="collector-legend-name">
                          {category.name}
                        </span>

                        <strong>{category.value}</strong>
                      </div>
                    ))}
                  </div>

                </div>

              ) : (

                <p className="collector-empty-message">
                  No available product categories.
                </p>

              )}

              <button
                className="chart-download-btn"
                onClick={() =>
                  downloadChartPNG(
                    "category-distribution-chart",
                    "EcoBin-Category-Distribution.png"
                  )
                }
                disabled={categoryData.length === 0}
              >
                ↓ Download Chart
              </button>

            </div>

            {/* MY BIDS */}

            <div className="collector-panel bids-panel">

              <div className="collector-panel-heading">
                <div>
                  <h3>My Recent Bids</h3>
                  <p>Track your bidding activity.</p>
                </div>

                <span className="collector-demo-label">
                  Demo data
                </span>
              </div>

              <div className="collector-bids-list">
                {demoBids.map((bid) => (
                  <div
                    className="collector-bid-item"
                    key={bid.name}
                  >
                    <div>
                      <strong>{bid.name}</strong>
                      <span>{bid.amount}</span>
                    </div>

                    <span
                      className={`collector-bid-status ${bid.status.toLowerCase()}`}
                    >
                      {bid.status}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* BOTTOM SECTION */}

          <div className="collector-bottom-grid">

            {/* UPCOMING PICKUPS */}

            <div className="collector-panel pickups-panel">

              <div className="collector-panel-heading">
                <div>
                  <h3>Upcoming Pickups</h3>
                  <p>Your scheduled collection activities.</p>
                </div>

                <span className="collector-demo-label">
                  Demo data
                </span>
              </div>

              <div className="collector-pickups-list">
                {demoPickups.map((pickup) => (
                  <div
                    className="collector-pickup-item"
                    key={pickup.name}
                  >
                    <div className="collector-pickup-icon">
                      🚚
                    </div>

                    <div className="collector-pickup-details">
                      <strong>{pickup.name}</strong>
                      <span>{pickup.location}</span>
                      <span>{pickup.date}</span>
                    </div>

                    <span className="collector-pickup-status">
                      {pickup.status}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* ENVIRONMENTAL IMPACT */}

            <div className="collector-panel collector-impact-panel">

              <div className="collector-impact-heading">
                <h3>Your Environmental Impact</h3>

                <p>
                  Your contribution towards a greener future.
                </p>
              </div>

              <div className="collector-impact-stats">

                <div>
                  <span>♻</span>
                  <strong>250 kg</strong>
                  <p>E-waste Collected</p>
                </div>

                <div>
                  <span>🌱</span>
                  <strong>32</strong>
                  <p>Devices Recovered</p>
                </div>

              </div>

              <p className="collector-impact-note">
                Illustrative impact figures for presentation only.
              </p>

            </div>

          </div>

        </>
      )}

    </div>
  );
}

export default CollectorDashboard;
