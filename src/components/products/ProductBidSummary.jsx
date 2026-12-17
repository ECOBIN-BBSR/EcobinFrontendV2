import { useEffect, useState } from "react";

import bidService from "../../services/bidService";

function ProductBidSummary({ product }) {
    const [highestBid, setHighestBid] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        let isCurrent = true;

        const fetchHighestBid = async () => {
            try {
                setLoading(true);
                setError("");

                const result = await bidService.getHighestBidByProduct(product.id);

                if (
                    result != null &&
                    (
                        typeof result !== "object" ||
                        result.bidPrice == null ||
                        !Number.isFinite(Number(result.bidPrice))
                    )
                ) {
                    throw new Error(
                        "The bid service returned an invalid highest bid."
                    );
                }

                if (isCurrent) {
                    setHighestBid(result ?? null);
                }
            } catch (err) {
                const message = err.response?.data?.message;
                const noBidsFound =
                    err.response?.status === 400 &&
                    typeof message === "string" &&
                    message.trim().toLowerCase() === "no bids found for this product";

                if (!noBidsFound) {
                    console.error("Failed to fetch highest bid:", err);
                }

                if (isCurrent) {
                    setHighestBid(null);
                    setError(noBidsFound
                        ? ""
                        : message ||
                            err.message ||
                            "Unable to load the current bid. Please try again.");
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        };

        if (product?.id) {
            fetchHighestBid();
        }

        return () => {
            isCurrent = false;
        };
    }, [product?.id, reloadCount]);

    const bidPrice = Number(highestBid?.bidPrice);
    const formattedAmount =
        highestBid?.bidPrice != null && Number.isFinite(bidPrice)
            ? new Intl.NumberFormat("en-IN", {
                maximumFractionDigits: 2
            }).format(bidPrice)
            : null;

    return (
        <section
            className="product-bid-summary"
            aria-labelledby="product-bid-summary-heading"
        >
            <h2 id="product-bid-summary-heading">Highest bid</h2>
            <p className="product-bid-summary-amount" aria-live="polite">
                {loading
                    ? "Loading..."
                    : error
                        ? "Unavailable"
                        : formattedAmount !== null
                            ? `Rs. ${formattedAmount}`
                            : "No bids yet"}
            </p>
            {error && (
                <p className="product-bid-summary-error" role="alert">
                    {error}{" "}
                    <button
                        className="product-bid-summary-retry"
                        onClick={() => setReloadCount(count => count + 1)}
                        type="button"
                    >
                        Try again
                    </button>
                </p>
            )}
        </section>
    );
}

export default ProductBidSummary;
