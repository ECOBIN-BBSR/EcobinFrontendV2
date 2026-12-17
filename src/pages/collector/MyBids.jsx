import { useEffect, useState } from "react";
import { ChevronDown, Package } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import bidService from "../../services/bidService";
import { getProductById } from "../../services/productService";

import "../../Styles/collector/myBids.css";

function getBidId(bid) {
    return bid.id ?? bid.Id ?? bid.bidId ?? bid.BidId;
}

function getProductId(bid) {
    return bid.productId ?? bid.ProductId ??
        bid.product?.id ?? bid.product?.Id ??
        bid.Product?.id ?? bid.Product?.Id;
}

function getBidDate(bid) {
    return bid.createdAt ?? bid.CreatedAt ?? bid.createdOn ?? bid.CreatedOn;
}

function getErrorMessage(error) {
    return error.response?.data?.message ||
        error.response?.data?.detail ||
        "Unable to load your bids. Please try again.";
}

function groupBidsByProduct(bids) {
    const groups = new Map();

    bids.forEach((bid, index) => {
        const productId = getProductId(bid);
        const product = bid.product ?? bid.Product ?? {};
        const bidId = getBidId(bid);
        const key = productId == null
            ? `bid-${bidId ?? index}`
            : String(productId);

        if (!groups.has(key)) {
            groups.set(key, {
                key,
                productId,
                productName: product.name ?? product.Name ??
                    bid.productName ?? bid.ProductName ??
                    (productId == null ? "Product details unavailable" : `Product #${productId}`),
                bids: []
            });
        }

        groups.get(key).bids.push({ ...bid, _displayKey: bidId ?? index });
    });

    return [...groups.values()];
}

function formatBidAmount(value) {
    const amount = Number(value);
    return value != null && Number.isFinite(amount)
        ? `Rs. ${new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 2
        }).format(amount)}`
        : "Amount unavailable";
}

function formatBidDate(value) {
    if (!value) {
        return "Date unavailable";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? "Date unavailable"
        : date.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
}

function MyBids() {
    const { user } = useAuth();
    const [productGroups, setProductGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        let isCurrent = true;

        const fetchBids = async () => {
            try {
                setLoading(true);
                setError("");

                if (!user?.userId) {
                    throw new Error("Your collector account could not be identified.");
                }

                const result = await bidService.getBidsByCollector(user.userId);
                if (!Array.isArray(result)) {
                    throw new Error("The bid service returned an invalid bid list.");
                }

                const groups = groupBidsByProduct(result);
                const groupsWithProducts = await Promise.all(
                    groups.map(async group => {
                        if (
                            group.productId == null ||
                            group.productName !== `Product #${group.productId}`
                        ) {
                            return group;
                        }

                        try {
                            const product = await getProductById(group.productId);
                            return {
                                ...group,
                                productName: product?.name ?? product?.Name ??
                                    group.productName
                            };
                        } catch (productError) {
                            console.error(
                                `Failed to load product ${group.productId} for bid history:`,
                                productError
                            );
                            return group;
                        }
                    })
                );

                groupsWithProducts.forEach(group => {
                    group.bids.sort((first, second) => {
                        const firstDate = new Date(getBidDate(first)).getTime();
                        const secondDate = new Date(getBidDate(second)).getTime();
                        return (Number.isFinite(secondDate) ? secondDate : 0) -
                            (Number.isFinite(firstDate) ? firstDate : 0);
                    });
                });

                groupsWithProducts.sort((first, second) =>
                    first.productName.localeCompare(second.productName)
                );

                if (isCurrent) {
                    setProductGroups(groupsWithProducts);
                }
            } catch (fetchError) {
                console.error("Failed to fetch collector bids:", fetchError);
                if (isCurrent) {
                    setProductGroups([]);
                    setError(fetchError.message || getErrorMessage(fetchError));
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        };

        fetchBids();

        return () => {
            isCurrent = false;
        };
    }, [user?.userId, reloadCount]);

    const bidCount = productGroups.reduce(
        (total, group) => total + group.bids.length,
        0
    );

    return (
        <main className="my-bids-page">
            <header className="my-bids-header">
                <div>
                    <h1>My Bids</h1>
                    <p>Review your bids grouped by product.</p>
                </div>
                {!loading && !error && (
                    <p className="my-bids-count">
                        {bidCount} {bidCount === 1 ? "bid" : "bids"} across{" "}
                        {productGroups.length} {productGroups.length === 1 ? "product" : "products"}
                    </p>
                )}
            </header>

            {loading && (
                <div className="my-bids-message" role="status">
                    Loading your bids...
                </div>
            )}

            {!loading && error && (
                <div className="my-bids-message my-bids-error" role="alert">
                    <p>{error}</p>
                    <button
                        type="button"
                        onClick={() => setReloadCount(count => count + 1)}
                    >
                        Try again
                    </button>
                </div>
            )}

            {!loading && !error && productGroups.length === 0 && (
                <div className="my-bids-message">
                    <Package size={28} aria-hidden="true" />
                    <h2>No bids yet</h2>
                    <p>Your bids will appear here after you place them.</p>
                </div>
            )}

            {!loading && !error && productGroups.length > 0 && (
                <section className="my-bids-groups" aria-label="Bids grouped by product">
                    {productGroups.map(group => (
                        <details className="my-bids-product" key={group.key}>
                            <summary>
                                <span className="my-bids-product-summary">
                                    <strong>{group.productName}</strong>
                                    <span>
                                        {group.bids.length} {group.bids.length === 1 ? "bid" : "bids"}
                                    </span>
                                </span>
                                <ChevronDown size={19} aria-hidden="true" />
                            </summary>

                            <div className="my-bids-product-content">
                                {group.productId != null && (
                                    <Link to={`/collector/browse/${group.productId}`}>
                                        View product
                                    </Link>
                                )}
                                <ul>
                                    {group.bids.map((bid, index) => {
                                        const bidId = bid._displayKey ?? index;
                                        const bidStatus = bid.status ?? bid.Status;

                                        return (
                                            <li className="my-bids-item" key={bidId}>
                                                <div>
                                                    <span>Bid amount</span>
                                                    <strong>
                                                        {formatBidAmount(bid.bidPrice ?? bid.BidPrice)}
                                                    </strong>
                                                </div>
                                                <div>
                                                    <span>Placed</span>
                                                    <strong>{formatBidDate(getBidDate(bid))}</strong>
                                                </div>
                                                {bidStatus && (
                                                    <div>
                                                        <span>Status</span>
                                                        <strong>{bidStatus}</strong>
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </details>
                    ))}
                </section>
            )}
        </main>
    );
}

export default MyBids;
