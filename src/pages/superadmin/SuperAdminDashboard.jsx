
import { useCallback, useEffect, useState } from "react";

import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  getAdminSummary,
  getRevenueAndPickups,
  getCategoryDistribution,
  getTopProducts,
  getRecentTransactions,
  getEnvironmentalImpact,
} from "../../services/adminAnalyticsService";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "../../Styles/superadmin/superadmin-dashboard.css";

const CATEGORY_COLORS = [
  "#176B45",
  "#55A77A",
  "#91C5A5",
  "#B9DCC6",
  "#DCEDE2",
  "#8AA99A",
];

const formatCurrency = (value) => {
  if (value === null || value === undefined) return "—";

  return `₹${Number(value).toLocaleString("en-IN")}`;
};

const formatNumber = (value) => {
  if (value === null || value === undefined) return "—";

  return Number(value).toLocaleString("en-IN");
};

function EmptyMessage({ message }) {
  return <div className="superadmin-empty">{message}</div>;
}

function SuperAdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [revenuePickups, setRevenuePickups] = useState([]);
  const [categories, setCategories] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [environmentalImpact, setEnvironmentalImpact] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError("");

    const results = await Promise.allSettled([
      getAdminSummary(),
      getRevenueAndPickups(),
      getCategoryDistribution(),
      getTopProducts(),
      getRecentTransactions(),
      getEnvironmentalImpact(),
    ]);

    const [
      summaryResult,
      revenueResult,
      categoryResult,
      productsResult,
      transactionsResult,
      impactResult,
    ] = results;

    const failedSections = [];

    if (summaryResult.status === "fulfilled") {
      setSummary(summaryResult.value);
    } else {
      setSummary(null);
      failedSections.push("Summary");
    }

    if (revenueResult.status === "fulfilled") {
      setRevenuePickups(
        Array.isArray(revenueResult.value)
          ? revenueResult.value
          : []
      );
    } else {
      setRevenuePickups([]);
      failedSections.push("Revenue and pickups");
    }

    if (categoryResult.status === "fulfilled") {
      setCategories(
        Array.isArray(categoryResult.value)
          ? categoryResult.value
          : []
      );
    } else {
      setCategories([]);
      failedSections.push("Categories");
    }

    if (productsResult.status === "fulfilled") {
      setTopProducts(
        Array.isArray(productsResult.value)
          ? productsResult.value
          : []
      );
    } else {
      setTopProducts([]);
      failedSections.push("Top products");
    }

    if (transactionsResult.status === "fulfilled") {
      setTransactions(
        Array.isArray(transactionsResult.value)
          ? transactionsResult.value
          : []
      );
    } else {
      setTransactions([]);
      failedSections.push("Transactions");
    }

    if (impactResult.status === "fulfilled") {
      setEnvironmentalImpact(impactResult.value);
    } else {
      setEnvironmentalImpact(null);
      failedSections.push("Environmental impact");
    }

    if (failedSections.length > 0) {
      setError(
        `Unable to load: ${failedSections.join(", ")}.`
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const downloadDashboardData = () => {
    const sections = [
      {
        title: "Platform Summary",
        headers: ["Metric", "Value"],
        data: [
          ["Total Products Listed", summary?.totalProductsListed],
          ["Products Sold", summary?.productsSold],
          ["Total Seller Revenue", summary?.totalSellerRevenue],
          ["Active Listings", summary?.activeListings],
        ],
      },
      {
        title: "Revenue and Pickups",
        headers: ["Month", "Seller Revenue", "Collector Pickups"],
        data: revenuePickups.map((item) => [
          item.month,
          item.sellerRevenue,
          item.collectorPickups,
        ]),
      },
      {
        title: "Category Distribution",
        headers: ["Category", "Product Count"],
        data: categories.map((item) => [
          item.categoryName,
          item.productCount,
        ]),
      },
      {
        title: "Top Products",
        headers: ["Product ID", "Product", "Category", "Units Sold"],
        data: topProducts.map((item) => [
          item.productId,
          item.productName,
          item.categoryName,
          item.unitsSold,
        ]),
      },
      {
        title: "Environmental Impact",
        headers: ["Metric", "Value"],
        data: [
          ["E-waste Reused (kg)", environmentalImpact?.ewasteReusedKg],
          ["Devices Given a Second Life", environmentalImpact?.devicesRecovered],
          ["E-waste Diverted (kg)", environmentalImpact?.ewasteDivertedKg],
        ],
      },
      {
        title: "Recent Transactions",
        headers: [
          "Transaction ID",
          "Product",
          "Seller",
          "Collector",
          "Amount",
          "Status",
        ],
        data: transactions.map((item) => [
          item.transactionId,
          item.productName,
          item.sellerName,
          item.collectorName,
          item.amount,
          item.status,
        ]),
      },
    ];

    const escapeCell = (value) => {
      let text = value === null || value === undefined
        ? ""
        : String(value);

      if (/^[=+\-@]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = [];

    sections.forEach((section) => {
      rows.push([section.title]);
      rows.push(section.headers);
      section.data.forEach((row) => rows.push(row));
      rows.push([]);
    });

    const csv = rows
      .map((row) => row.map(escapeCell).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "EcoBin-SuperAdmin-Analytics.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const downloadDashboardPDF = async () => {
    const dashboard = document.getElementById("superadmin-dashboard");

    if (!dashboard) return;

    try {
      const canvas = await html2canvas(dashboard, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#f7faf8",
        windowWidth: dashboard.scrollWidth,
      });

      const image = canvas.toDataURL("image/png");

      const pdf = new jsPDF("landscape", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imageHeight =
        (canvas.height * pageWidth) / canvas.width;

      let remainingHeight = imageHeight;
      let position = 0;

      pdf.addImage(
        image,
        "PNG",
        0,
        position,
        pageWidth,
        imageHeight
      );

      remainingHeight -= pageHeight;

      while (remainingHeight > 0) {
        position -= pageHeight;
        pdf.addPage();

        pdf.addImage(
          image,
          "PNG",
          0,
          position,
          pageWidth,
          imageHeight
        );

        remainingHeight -= pageHeight;
      }

      pdf.save("EcoBin-SuperAdmin-Report.pdf");
    } catch (error) {
      console.error("PDF download failed:", error);
      alert("Unable to generate PDF. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="superadmin-dashboard">
        <div className="superadmin-empty">
          Loading dashboard analytics...
        </div>
      </div>
    );
  }

  return (
    <div className="superadmin-dashboard" id="superadmin-dashboard">

      {/* HEADER */}
      <div className="superadmin-page-header">
        <div>
          <span className="superadmin-eyebrow">
            PLATFORM MANAGEMENT
          </span>

          <h1>Analytics and Impact</h1>

          <p>
            Marketplace performance, seller revenue and collector activity.
          </p>
        </div>

        
        <div className="superadmin-header-actions">

        <button
            className="superadmin-download-btn"
            onClick={downloadDashboardPDF}
        >
            <span>↓</span> Download PDF
        </button>

        <button
            className="superadmin-download-btn csv-download-btn"
            onClick={downloadDashboardData}
        >
            <span>↓</span> Download CSV
        </button>

        <button
            className="superadmin-refresh-btn"
            onClick={fetchDashboardData}
        >
            ↻ Refresh
        </button>
        </div>

        </div>


      {error && (
        <div className="superadmin-error">
          {error}
        </div>
      )}

      {/* KPI CARDS */}
      <section className="superadmin-stats-grid">

        <div className="superadmin-stat-card">
          <div className="superadmin-stat-top">
            <span>Total Products Listed</span>
            <span className="superadmin-stat-icon">▤</span>
          </div>
          <h2>{formatNumber(summary?.totalProductsListed)}</h2>
          <p>Products listed on EcoBin.</p>
        </div>

        <div className="superadmin-stat-card">
          <div className="superadmin-stat-top">
            <span>Products Sold</span>
            <span className="superadmin-stat-icon">✓</span>
          </div>
          <h2>{formatNumber(summary?.productsSold)}</h2>
          <p>Successfully completed sales.</p>
        </div>

        <div className="superadmin-stat-card">
          <div className="superadmin-stat-top">
            <span>Total Revenue</span>
            <span className="superadmin-stat-icon">₹</span>
          </div>
          <h2>{formatCurrency(summary?.totalSellerRevenue)}</h2>
          <p>Revenue from completed sales.</p>
        </div>

        <div className="superadmin-stat-card">
          <div className="superadmin-stat-top">
            <span>Active Listings</span>
            <span className="superadmin-stat-icon">◉</span>
          </div>
          <h2>{formatNumber(summary?.activeListings)}</h2>
          <p>Products currently available.</p>
        </div>

      </section>

      {/* FIRST ANALYTICS ROW: LINE + PIE + TOP PRODUCTS */}
      <section className="superadmin-main-analytics-grid">

        {/* REVENUE AND PICKUPS */}
        <div className="superadmin-panel">
          <div className="superadmin-panel-header">
            <div>
              <h2>Revenue Overview</h2>
              <p>Monthly seller revenue and collector pickups</p>
            </div>
          </div>

          {revenuePickups.length === 0 ? (
            <EmptyMessage message="No revenue data available." />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <ComposedChart
                data={revenuePickups}
                margin={{ top: 10, right: 5, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E8EEE9"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#718078", fontSize: 11 }}
                />

                <YAxis
                  yAxisId="revenue"
                  orientation="left"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#718078", fontSize: 10 }}
                  tickFormatter={(value) =>
                    value >= 1000
                      ? `₹${value / 1000}k`
                      : `₹${value}`
                  }
                />

                <YAxis
                  yAxisId="pickups"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#718078", fontSize: 10 }}
                  allowDecimals={false}
                />

                <Tooltip
                  formatter={(value, name) =>
                    name === "Seller Revenue"
                      ? [formatCurrency(value), name]
                      : [formatNumber(value), name]
                  }
                />

                <Legend />

                <Line
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="sellerRevenue"
                  name="Seller Revenue"
                  stroke="#188653"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />

                <Line
                  yAxisId="pickups"
                  type="monotone"
                  dataKey="collectorPickups"
                  name="Collector Pickups"
                  stroke="#E69A36"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* CATEGORY DISTRIBUTION */}
        <div className="superadmin-panel">
          <div className="superadmin-panel-header">
            <div>
              <h2>Product Category Distribution</h2>
              <p>Marketplace products by category</p>
            </div>
          </div>

          {categories.length === 0 ? (
            <EmptyMessage message="No category data available." />
          ) : (
            <div className="superadmin-category-content">

              <div className="superadmin-donut-wrapper">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categories}
                      dataKey="productCount"
                      nameKey="categoryName"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                    >
                      {categories.map((item, index) => (
                        <Cell
                          key={item.categoryName}
                          fill={
                            CATEGORY_COLORS[
                              index % CATEGORY_COLORS.length
                            ]
                          }
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="superadmin-category-legend">
                {categories.map((category, index) => (
                  <div
                    className="superadmin-category-item"
                    key={category.categoryName}
                  >
                    <span
                      className="superadmin-category-dot"
                      style={{
                        backgroundColor:
                          CATEGORY_COLORS[
                            index % CATEGORY_COLORS.length
                          ],
                      }}
                    />

                    <span>{category.categoryName}</span>

                    <strong>
                      {formatNumber(category.productCount)}
                    </strong>
                  </div>
                ))}
              </div>

            </div>
          )}
        </div>

        {/* TOP PRODUCTS */}
        <div className="superadmin-panel">
          <div className="superadmin-panel-header">
            <div>
              <h2>Top Performing Products</h2>
              <p>Best-selling items by units sold</p>
            </div>
          </div>

          {topProducts.length === 0 ? (
            <EmptyMessage message="No product data available." />
          ) : (
            <div className="superadmin-top-products">
              {topProducts.map((product, index) => {
                const maxSold = Math.max(
                  ...topProducts.map((item) => item.unitsSold),
                  1
                );

                return (
                  <div
                    className="superadmin-product-row"
                    key={product.productId}
                  >
                    <div className="superadmin-product-info">
                      <strong>{product.productName}</strong>
                      <span>{product.categoryName}</span>

                      <div className="superadmin-progress-track">
                        <div
                          className="superadmin-progress-fill"
                          style={{
                            width: `${
                              (product.unitsSold / maxSold) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <strong className="superadmin-product-count">
                      {formatNumber(product.unitsSold)} units
                    </strong>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </section>

      {/* SECOND ROW: ENVIRONMENTAL IMPACT + TRANSACTIONS */}
      <section className="superadmin-bottom-grid">

        {/* ENVIRONMENTAL IMPACT */}
        <div className="superadmin-impact-panel">

          <div className="superadmin-panel-header">
            <div>
              <h2>
                <span className="impact-leaf">♧</span>
                Your Environmental Impact
              </h2>
              <p>Your contribution towards a more sustainable future.</p>
            </div>
          </div>

          {environmentalImpact ? (
            <div className="superadmin-impact-list">

              <div className="superadmin-impact-item">
                <div className="superadmin-impact-icon">♻</div>
                <span>E-waste Reused</span>
                <strong>
                  {formatNumber(environmentalImpact.ewasteReusedKg)} kg
                </strong>
              </div>

              <div className="superadmin-impact-item">
                <div className="superadmin-impact-icon">♧</div>
                <span>Devices Given a Second Life</span>
                <strong>
                  {formatNumber(environmentalImpact.devicesRecovered)}
                </strong>
              </div>

              <div className="superadmin-impact-item">
                <div className="superadmin-impact-icon">◉</div>
                <span>E-waste Diverted from Disposal</span>
                <strong>
                  {formatNumber(environmentalImpact.ewasteDivertedKg)} kg
                </strong>
              </div>

            </div>
          ) : (
            <EmptyMessage message="Environmental impact data is unavailable." />
          )}

        </div>

        {/* RECENT TRANSACTIONS */}
        <div className="superadmin-panel superadmin-transactions-panel">

          <div className="superadmin-panel-header">
            <div>
              <h2>Recent Platform Transactions</h2>
              <p>Latest e-waste orders</p>
            </div>
          </div>

          {transactions.length === 0 ? (
            <EmptyMessage message="No recent transactions available." />
          ) : (
            <div className="superadmin-table-wrapper">
              <table className="superadmin-transactions-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Seller</th>
                    <th>Collector</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.transactionId}>
                      <td>{transaction.productName}</td>
                      <td>{transaction.sellerName}</td>
                      <td>{transaction.collectorName}</td>
                      <td>{formatCurrency(transaction.amount)}</td>
                      <td>
                        <span
                          className={`superadmin-status status-${String(
                            transaction.status
                          ).toLowerCase()}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </section>

    </div>
  );
}

export default SuperAdminDashboard;
