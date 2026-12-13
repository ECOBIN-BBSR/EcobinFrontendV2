
import { useEffect, useRef, useState } from "react";
import { Gavel, X } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import bidService from "../../services/bidService";

function formatCountdown(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [days, hours, minutes, seconds]
        .map(value => String(value).padStart(2, "0"))
        .join(":");
}

function ProductBidPanel({ product }) {
    const { user } = useAuth();
    const [highestBid, setHighestBid] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);
    const [now, setNow] = useState(null);
    const [isBidModalOpen, setIsBidModalOpen] = useState(false);
    const [bidAmount, setBidAmount] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const bidInputRef = useRef(null);
    const bidButtonRef = useRef(null);

    // Fetch highest bid for the product
    useEffect(() => {
        let isCurrent = true;

        const fetchBids = async () => {
            try {
                setLoading(true);
                setError("");

                const result = await bidService.getHighestBidByProduct(
                    product.id
                );

                if (
                    result !== null &&
                    typeof result !== "undefined" &&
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
            fetchBids();
        }

        return () => {
            isCurrent = false;
        };

    }, [product?.id, reloadCount]);


    // Update countdown every second
    useEffect(() => {
        const updateNow = () => setNow(Date.now());
        const initialTimer = window.setTimeout(updateNow, 0);
        const timer = window.setInterval(updateNow, 1000);

        return () => {
            window.clearTimeout(initialTimer);
            window.clearInterval(timer);
        };
    }, []);

    useEffect(() => {
        if (!isBidModalOpen) {
            return undefined;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        bidInputRef.current?.focus();

        const handleKeyDown = event => {
            if (event.key === "Escape" && !isSubmitting) {
                setIsBidModalOpen(false);
                setBidAmount("");
                setFormError("");
                window.setTimeout(() => bidButtonRef.current?.focus(), 0);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isBidModalOpen, isSubmitting]);


    // Calculate bid deadline
    const deadline = product?.bidDeadline
        ? new Date(product.bidDeadline)
        : null;

    const deadlineTime =
        deadline && !Number.isNaN(deadline.getTime())
            ? deadline.getTime()
            : null;

    const bidExpired =
        deadlineTime !== null &&
        now !== null &&
        deadlineTime <= now;


    // Format highest bid amount
    const bidPrice = Number(highestBid?.bidPrice);

    const formattedAmount =
        highestBid?.bidPrice != null && Number.isFinite(bidPrice)
            ? new Intl.NumberFormat("en-IN", {
                maximumFractionDigits: 2
            }).format(bidPrice)
            : null;

    const closeBidModal = () => {
        if (isSubmitting) {
            return;
        }

        setIsBidModalOpen(false);
        setBidAmount("");
        setFormError("");
        window.setTimeout(() => bidButtonRef.current?.focus(), 0);
    };

    const openBidModal = () => {
        setBidAmount("");
        setFormError("");
        setSuccessMessage("");
        setIsBidModalOpen(true);
    };

    const handleBidSubmit = async event => {
        event.preventDefault();
        setFormError("");

        if (bidExpired) {
            setFormError("Bidding has ended for this product.");
            return;
        }

        const amount = Number(bidAmount);
        if (!Number.isFinite(amount) || amount <= 0) {
            setFormError("Enter a bid amount greater than zero.");
            return;
        }

        if (Number.isFinite(bidPrice) && amount < bidPrice) {
            setFormError(
                `Your bid must be at least Rs. ${formattedAmount}.`
            );
            return;
        }

        if (!user?.userId) {
            setFormError("Your collector account could not be identified.");
            return;
        }

        try {
            setIsSubmitting(true);
            await bidService.placeBid({
                productId: product.id,
                collectorId: user.userId,
                bidPrice: amount
            });

            setIsBidModalOpen(false);
            setBidAmount("");
            setSuccessMessage("Your bid was submitted successfully.");
            setReloadCount(count => count + 1);
        } catch (err) {
            console.error("Failed to place bid:", err);
            setFormError(
                err.response?.data?.message ||
                "Unable to submit your bid. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const actionDisabled =
        loading || Boolean(error) || bidExpired || !user?.userId;


    return (
        <section
            className="product-bid-panel"
            aria-labelledby="product-bid-heading"
        >

            <div className="product-bid-panel-info">

                <h2 id="product-bid-heading">
                    Current Bid
                </h2>

                <p className="product-bid-amount" aria-live="polite">
                    {loading
                        ? "Loading..."
                        : error
                            ? "Unavailable"
                            : formattedAmount !== null
                                ? `Rs. ${formattedAmount}`
                                : "No bids yet"}
                </p>

                {!loading && !error && highestBid === null && (
                    <p className="product-bid-empty-message" role="status">
                        You could be the first bidder!
                    </p>
                )}


                {/* Bid Countdown */}

                {deadlineTime === null ? (
                    <p className="product-bid-countdown">
                        Bid deadline unavailable
                    </p>
                ) : bidExpired ? (
                    <p className="product-bid-countdown">
                        Bidding has ended
                    </p>
                ) : now === null ? (
                    <p className="product-bid-countdown">
                        Calculating time...
                    </p>
                ) : (
                    <p className="product-bid-countdown" aria-live="off">
                        Bid expiring in{" "}
                        {formatCountdown(deadlineTime - now)}
                    </p>
                )}


                {/* Error Message */}

                {error && (
                    <p className="product-bid-error" role="alert">
                        {error}

                        {" "}

                        <button
                            className="product-bid-retry"
                            onClick={() =>
                                setReloadCount(count => count + 1)
                            }
                            type="button"
                        >
                            Try again
                        </button>
                    </p>
                )}

                {successMessage && (
                    <p className="product-bid-success" role="status">
                        {successMessage}
                    </p>
                )}

            </div>


            {/* Place Bid Button */}

            <div className="product-bid-panel-action">

                <button
                    ref={bidButtonRef}
                    className="product-details-button"
                    disabled={actionDisabled}
                    onClick={openBidModal}
                    type="button"
                >
                    Place bid
                </button>

                {bidExpired && <span>Bidding has ended.</span>}
                {!user?.userId && <span>Collector account unavailable.</span>}

            </div>

            {isBidModalOpen && (
                <div
                    className="product-bid-modal-backdrop"
                    onClick={event => {
                        if (event.target === event.currentTarget) {
                            closeBidModal();
                        }
                    }}
                >
                    <section
                        className="product-bid-modal"
                        aria-labelledby="product-bid-modal-title"
                        aria-describedby="product-bid-modal-description"
                        aria-modal="true"
                        role="dialog"
                    >
                        <header className="product-bid-modal-header">
                            <span className="product-bid-modal-icon">
                                <Gavel size={20} aria-hidden="true" />
                            </span>
                            <button
                                aria-label="Close bid dialog"
                                className="product-bid-modal-close"
                                disabled={isSubmitting}
                                onClick={closeBidModal}
                                type="button"
                            >
                                <X size={19} aria-hidden="true" />
                            </button>
                        </header>

                        <h2 id="product-bid-modal-title">Place your bid</h2>
                        <p
                            className="product-bid-modal-description"
                            id="product-bid-modal-description"
                        >
                            Enter the amount you would like to offer for{" "}
                            <strong>{product.name || "this product"}</strong>.
                        </p>

                        <div className="product-bid-modal-current">
                            <span>Current highest bid</span>
                            <strong>
                                {formattedAmount !== null
                                    ? `Rs. ${formattedAmount}`
                                    : "No bids yet"}
                            </strong>
                        </div>
                        {highestBid === null && (
                            <p className="product-bid-modal-first">
                                    No bids yet — you could be the first bidder!
                            </p>
                        )}

                        <form
                            className="product-bid-form"
                            onSubmit={handleBidSubmit}
                        >
                            <label htmlFor="product-bid-amount">
                                Your bid amount
                            </label>
                            <div className="product-bid-input-wrap">
                                <span aria-hidden="true">Rs.</span>
                                <input
                                    ref={bidInputRef}
                                    autoComplete="off"
                                    id="product-bid-amount"
                                    inputMode="decimal"
                                    min="0.01"
                                    onChange={event => {
                                        setBidAmount(event.target.value);
                                        setFormError("");
                                    }}
                                    placeholder="Enter amount"
                                    step="0.01"
                                    type="number"
                                    value={bidAmount}
                                />
                            </div>
                            <p className="product-bid-input-hint">
                                {formattedAmount !== null
                                    ? "Your bid must be at least the current highest bid."
                                    : "Set the opening bid and be first to bid."}
                            </p>

                            {formError && (
                                <p className="product-bid-form-error" role="alert">
                                    {formError}
                                </p>
                            )}

                            <div className="product-bid-modal-actions">
                                <button
                                    className="product-bid-cancel"
                                    disabled={isSubmitting}
                                    onClick={closeBidModal}
                                    type="button"
                                >
                                    Cancel
                                </button>
                                <button
                                    className="product-bid-submit"
                                    disabled={isSubmitting}
                                    type="submit"
                                >
                                    {isSubmitting ? "Submitting..." : "Submit bid"}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}

        </section>
    );
}

export default ProductBidPanel;
