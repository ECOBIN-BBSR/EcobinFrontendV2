import { useEffect, useState } from "react";
import { Clock3, Package } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import bidService from "../../services/bidService";
import { getProductById } from "../../services/productService";

import "../../Styles/seller/sellerBids.css";

function isNoBidsError(error) {
    const message = error.response?.data?.message;
    return error.response?.status === 400 &&
        typeof message === "string" &&
        message.trim().toLowerCase() === "no bids found for this product";
}

function formatAmount(value) {
    const amount = Number(value);
    return value != null && Number.isFinite(amount)
        ? `Rs. ${new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 2
        }).format(amount)}`
        : "Price unavailable";
}

function formatRemainingTime(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const clock = [hours, minutes, seconds]
        .map(value => String(value).padStart(2, "0"))
        .join(":");

    return days > 0 ? `${days}d ${clock}` : clock;
}

function SellerBidsPage() {
    const location = useLocation();
    const productId = location.state?.productId;
    const [product, setProduct] = useState(null);
    const [bids, setBids] = useState([]);
    const [highestBid, setHighestBid] = useState(null);
    const [now, setNow] = useState(Date.now());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        let isCurrent = true;

        const fetchProductBids = async () => {
            if (productId == null) {
                setError("Open bids from one of your product details pages to see its bids.");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError("");

                const [productResult, bidsResult] = await Promise.all([
                    getProductById(productId),
                    bidService.getBidsByProduct(productId).catch(bidsError => {
                        if (isNoBidsError(bidsError)) {
                            return [];
                        }
                        throw bidsError;
                    })
                ]);

                if (!Array.isArray(bidsResult)) {
                    throw new Error("The bid service returned an invalid bid list.");
                }

                let highestResult = null;
                if (bidsResult.length > 0) {
                    try {
                        highestResult = await bidService.getHighestBidByProduct(productId);
                    } catch (highestError) {
                        if (!isNoBidsError(highestError)) {
                            throw highestError;
                        }
                    }
                }

                if (isCurrent) {
                    setProduct(productResult);
                    setBids(bidsResult);
                    setHighestBid(highestResult);
                }
            } catch (fetchError) {
                console.error("Failed to load seller product bids:", fetchError);
                if (isCurrent) {
                    setProduct(null);
                    setBids([]);
                    setHighestBid(null);
                    setError(
                        fetchError.response?.data?.message ||
                        fetchError.response?.data?.detail ||
                        fetchError.message ||
                        "Unable to load bids for this product. Please try again."
                    );
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        };

        fetchProductBids();

        return () => {
            isCurrent = false;
        };
    }, [productId, reloadCount]);

    const deadline = product?.bidDeadline
        ? new Date(product.bidDeadline)
        : null;
    const deadlineTime = deadline && !Number.isNaN(deadline.getTime())
        ? deadline.getTime()
        : null;
    const timeRemaining = deadlineTime == null
        ? null
        : deadlineTime - now;
    const deadlinePassed = timeRemaining != null && timeRemaining <= 0;
    const formattedDeadline = deadlineTime == null
        ? "Deadline unavailable"
        : deadline.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });

    return (
        <main className="seller-bids-page">
            <header className="seller-bids-header">
                <div>
                    <p className="seller-bids-eyebrow">Product bids</p>
                    <h1>{product?.name || "Bids"}</h1>
                    <p className="seller-bids-deadline">
                        <Clock3 size={16} aria-hidden="true" />
                        <span>
                            Bid deadline: {formattedDeadline}
                            {timeRemaining != null && (
                                deadlinePassed
                                    ? " — Deadline passed"
                                    : ` — ${formatRemainingTime(timeRemaining)} remaining`
                            )}
                        </span>
                    </p>
                </div>
                {productId && (
                    <Link
                        className="seller-bids-back-link"
                        to={`/seller/my-products/${productId}`}
                    >
                        Back to product
                    </Link>
                )}
            </header>

            <p className="seller-bids-notice" role="status">
                Bids will be accepted once the deadline is over.
            </p>

            {!loading && error && (
                <div className="seller-bids-message seller-bids-error" role="alert">
                    <p>{error}</p>
                    {productId && (
                        <button
                            type="button"
                            onClick={() => setReloadCount(count => count + 1)}
                        >
                            Try again
                        </button>
                    )}
                </div>
            )}

            {loading && (
                <div className="seller-bids-message" role="status">
                    Loading bids...
                </div>
            )}

            {!loading && !error && (
                <>
                    <section className="seller-bids-highest" aria-label="Highest bid">
                        <span>Current highest bidding price</span>
                        <strong>
                            {bids.length === 0
                                ? "No bids yet"
                                : formatAmount(highestBid?.bidPrice ?? highestBid?.BidPrice)}
                        </strong>
                    </section>

                    <section className="seller-bids-list-section" aria-labelledby="seller-bids-list-heading">
                        <div className="seller-bids-list-header">
                            <h2 id="seller-bids-list-heading">All bids</h2>
                            <span>{bids.length} {bids.length === 1 ? "bid" : "bids"}</span>
                        </div>

                        {bids.length > 0 ? (
                            <ol className="seller-bids-list">
                                {bids.map((bid, index) => (
                                    <li key={bid.id ?? bid.Id ?? bid.bidId ?? bid.BidId ?? index}>
                                        <span>Bid {index + 1}</span>
                                        <strong>{formatAmount(bid.bidPrice ?? bid.BidPrice)}</strong>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <div className="seller-bids-message">
                                <Package size={25} aria-hidden="true" />
                                <p>No bids have been placed on this product yet.</p>
                            </div>
                        )}
                    </section>
                </>
            )}
        </main>
    );
}

export default SellerBidsPage;
