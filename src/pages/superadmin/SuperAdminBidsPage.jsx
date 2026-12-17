import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronDown, RefreshCw, Search } from "lucide-react";

import bidService from "../../services/bidService";
import { getAllProducts } from "../../services/productService";
import { getAllUsers } from "../../services/userServices";

import "../../Styles/superadmin/superadmin-bids.css";

function getList(response, key) {
    const list = Array.isArray(response)
        ? response
        : response?.[key] ?? response?.data ?? [];

    if (!Array.isArray(list)) {
        throw new Error(`The service returned an invalid ${key} list.`);
    }

    return list;
}

function isNoBidsError(error) {
    const message = error.response?.data?.message;
    return error.response?.status === 400 &&
        typeof message === "string" &&
        message.trim().toLowerCase() === "no bids found for this product";
}

function getProductId(product) {
    return product.id ?? product.Id ?? product.productId ?? product.ProductId;
}

function getBidId(bid) {
    return bid.id ?? bid.Id ?? bid.bidId ?? bid.BidId;
}

function getCollectorId(bid) {
    return bid.collectorId ?? bid.CollectorId ??
        bid.userId ?? bid.UserId ??
        bid.collector?.id ?? bid.collector?.Id ??
        bid.Collector?.Id;
}

function getBidDate(bid) {
    return bid.createdAt ?? bid.CreatedAt ?? bid.createdOn ?? bid.CreatedOn;
}

function formatAmount(value) {
    const amount = Number(value);
    return value != null && Number.isFinite(amount)
        ? `Rs. ${new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 2
        }).format(amount)}`
        : "Unavailable";
}

function formatDate(value) {
    if (!value) {
        return "Unavailable";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? "Unavailable"
        : date.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
}

function getBidStatus(bid) {
    const status = bid.status ?? bid.Status;
    return typeof status === "string" && status.trim()
        ? status.trim().toUpperCase()
        : "PENDING";
}

function getErrorMessage(error) {
    return error.response?.data?.message ||
        error.response?.data?.detail ||
        error.message ||
        "Unable to load bids. Please try again.";
}

function SuperAdminBidsPage() {
    const [productGroups, setProductGroups] = useState([]);
    const [expandedProducts, setExpandedProducts] = useState(() => new Set());
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    const fetchBids = useCallback(async () => {
        try {
            const [productResponse, userResponse] = await Promise.all([
                getAllProducts(),
                getAllUsers()
            ]);
            const products = getList(productResponse, "products");
            const users = getList(userResponse, "users");
            const usersById = new Map(
                users.map(user => [
                    String(user.id ?? user.Id ?? user.userId ?? user.UserId),
                    user
                ])
            );

            const groups = await Promise.all(products.map(async product => {
                const productId = getProductId(product);
                if (productId == null) {
                    throw new Error("A product is missing its ID.");
                }

                let bids;
                try {
                    bids = await bidService.getBidsByProduct(productId);
                } catch (bidError) {
                    if (!isNoBidsError(bidError)) {
                        throw bidError;
                    }
                    bids = [];
                }

                if (!Array.isArray(bids)) {
                    throw new Error(`The bid service returned an invalid list for product ${productId}.`);
                }

                return {
                    product,
                    productId,
                    bids: bids.map((bid, index) => {
                        const collectorId = getCollectorId(bid);
                        return {
                            ...bid,
                            _displayKey: getBidId(bid) ?? `${productId}-${index}`,
                            _collectorId: collectorId,
                            _collector: collectorId == null
                                ? null
                                : usersById.get(String(collectorId)) ?? null
                        };
                    })
                };
            }));

            setProductGroups(
                groups
                    .filter(group => group.bids.length > 0)
                    .sort((first, second) =>
                        String(first.productId).localeCompare(String(second.productId), undefined, {
                            numeric: true
                        })
                    )
            );
        } catch (fetchError) {
            console.error("Failed to load superadmin bids:", fetchError);
            setProductGroups([]);
            setError(getErrorMessage(fetchError));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void Promise.resolve().then(fetchBids);
    }, [fetchBids, reloadCount]);

    const filteredGroups = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) {
            return productGroups;
        }

        return productGroups
            .map(group => ({
                ...group,
                bids: group.bids.filter(bid => {
                    const collector = bid._collector;
                    const values = [
                        group.productId,
                        group.product.name,
                        group.product.Name,
                        bid._collectorId,
                        collector?.name,
                        collector?.Name,
                        collector?.email,
                        collector?.Email,
                        collector?.phone,
                        collector?.Phone,
                        bid.bidPrice,
                        bid.BidPrice
                    ];

                    return values.some(value =>
                        String(value ?? "").toLowerCase().includes(query)
                    );
                })
            }))
            .filter(group => group.bids.length > 0);
    }, [productGroups, search]);

    const bidCount = productGroups.reduce(
        (total, group) => total + group.bids.length,
        0
    );

    const handleRefresh = () => {
        setLoading(true);
        setError("");
        setReloadCount(count => count + 1);
    };

    const toggleProduct = productId => {
        const key = String(productId);
        setExpandedProducts(current => {
            const next = new Set(current);
            if (next.has(key)) {
                next.delete(key);
            } else {
                next.add(key);
            }
            return next;
        });
    };

    return (
        <main className="admin-bids-page">
            <header className="admin-bids-header">
                <div>
                    <h1>Manage Bids</h1>
                    <p>Review bids and bidder details, grouped by product.</p>
                </div>
                <button
                    className="admin-bids-refresh-btn"
                    type="button"
                    onClick={handleRefresh}
                    disabled={loading}
                    title="Refresh bids"
                    aria-label="Refresh bids"
                >
                    <RefreshCw
                        size={17}
                        className={loading ? "admin-bids-spin" : ""}
                    />
                </button>
            </header>

            <section className="admin-bids-summary" aria-label="Bid summary">
                <div>
                    <span>Products with bids</span>
                    <strong>{productGroups.length}</strong>
                </div>
                <div>
                    <span>Total bids</span>
                    <strong>{bidCount}</strong>
                </div>
            </section>

            <section className="admin-bids-content" aria-labelledby="admin-bids-heading">
                <div className="admin-bids-list-header">
                    <div>
                        <h2 id="admin-bids-heading">Bids by product</h2>
                        {!loading && !error && (
                            <p>{filteredGroups.length} {filteredGroups.length === 1 ? "product" : "products"} shown</p>
                        )}
                    </div>
                    <label className="admin-bids-search">
                        <Search size={17} aria-hidden="true" />
                        <span className="admin-bids-visually-hidden">Search bids and bidders</span>
                        <input
                            type="search"
                            value={search}
                            onChange={event => setSearch(event.target.value)}
                            placeholder="Search product, bidder, or ID"
                        />
                    </label>
                </div>

                {loading && (
                    <p className="admin-bids-message" role="status">Loading bids...</p>
                )}

                {!loading && error && (
                    <div className="admin-bids-message admin-bids-error" role="alert">
                        <p>{error}</p>
                        <button
                            type="button"
                            onClick={handleRefresh}
                        >
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !error && filteredGroups.length === 0 && (
                    <p className="admin-bids-message" role="status">
                        {search.trim()
                            ? "No bids match your search."
                            : "There are no bids on any products yet."}
                    </p>
                )}

                {!loading && !error && filteredGroups.map(group => (
                    <article
                        className="admin-bids-product"
                        key={group.productId}
                    >
                        <header className="admin-bids-product-header">
                            <button
                                className="admin-bids-product-toggle"
                                type="button"
                                aria-expanded={expandedProducts.has(String(group.productId))}
                                aria-controls={`admin-bids-panel-${group.productId}`}
                                onClick={() => toggleProduct(group.productId)}
                            >
                                <span className="admin-bids-product-label">
                                    <span>Product ID: {group.productId}</span>
                                    <strong>{group.product.name ?? group.product.Name ?? "Unnamed product"}</strong>
                                </span>
                                <span className="admin-bids-product-actions">
                                    <span className="admin-bids-count">
                                        {group.bids.length} {group.bids.length === 1 ? "bid" : "bids"}
                                    </span>
                                    <ChevronDown
                                        className={expandedProducts.has(String(group.productId))
                                            ? "admin-bids-chevron admin-bids-chevron--expanded"
                                            : "admin-bids-chevron"}
                                        size={18}
                                        aria-hidden="true"
                                    />
                                </span>
                            </button>
                        </header>

                        <div
                            className="admin-bids-panel"
                            id={`admin-bids-panel-${group.productId}`}
                            hidden={!expandedProducts.has(String(group.productId))}
                        >
                        <div className="admin-bids-table-wrap">
                            <table className="admin-bids-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Bidder</th>
                                        <th scope="col">Contact</th>
                                        <th scope="col">Bid amount</th>
                                        <th scope="col">Placed</th>
                                        <th scope="col">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {group.bids.map(bid => {
                                        const collector = bid._collector;
                                        const status = getBidStatus(bid);

                                        return (
                                            <tr key={bid._displayKey}>
                                                <td>
                                                    <strong>
                                                        {collector?.name ??
                                                            collector?.Name ??
                                                            (bid._collectorId == null
                                                                ? "Bidder details unavailable"
                                                                : `Bidder #${bid._collectorId}`)}
                                                    </strong>
                                                    {bid._collectorId != null && (
                                                        <span className="admin-bids-secondary">
                                                            ID: {bid._collectorId}
                                                        </span>
                                                    )}
                                                </td>
                                                <td>
                                                    <span>{collector?.email ?? collector?.Email ?? "Email unavailable"}</span>
                                                    <span className="admin-bids-secondary">
                                                        {collector?.phone ?? collector?.Phone ?? "Phone unavailable"}
                                                    </span>
                                                </td>
                                                <td>{formatAmount(bid.bidPrice ?? bid.BidPrice)}</td>
                                                <td>{formatDate(getBidDate(bid))}</td>
                                                <td>
                                                    <span className={`admin-bids-status admin-bids-status--${status.toLowerCase()}`}>
                                                        {status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
}

export default SuperAdminBidsPage;
