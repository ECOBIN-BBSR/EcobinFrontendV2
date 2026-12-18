import { useEffect, useState } from "react";
import { Clock3, Info, Package } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import bidService from "../../services/bidService";
import { getProductById } from "../../services/productService";
import { useAuth } from "../../context/AuthContext";
import { createOrGetChatRoom } from "../../services/chatService";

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

function getBidId(bid) {
    return bid.id ?? bid.Id ?? bid.bidId ?? bid.BidId;
}

function getCollectorId(bid) {
    return bid.collectorId ?? bid.CollectorId;
}

function getBidStatus(bid) {
    const status = bid.status ?? bid.Status;
    return typeof status === "string" && status.trim()
        ? status.trim().toUpperCase()
        : "PENDING";
}

function SellerBidsPage() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [isOpeningChat, setIsOpeningChat] = useState(false);
    const [chatError, setChatError] = useState("");
    const location = useLocation();
    const productId = location.state?.productId;
    const [product, setProduct] = useState(null);
    const [bids, setBids] = useState([]);
    const [highestBid, setHighestBid] = useState(null);
    const [now, setNow] = useState(Date.now());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [bidActionError, setBidActionError] = useState("");
    const [isUpdatingBid, setIsUpdatingBid] = useState(false);
    const [showLockInfo, setShowLockInfo] = useState(false);
    const [reloadCount, setReloadCount] = useState(0);

    const handleOpenChat = async (bid) => {
        const bidId = getBidId(bid);
        const userId = user?.userId;

        if (!bidId || !userId) {
            setChatError("Bid ID or user information is unavailable.");
            return;
        }

        try {
            setIsOpeningChat(true);
            setChatError("");

            const chatRoom = await createOrGetChatRoom(bidId, userId);

            if (!chatRoom?.id) {
                throw new Error("Chat Service did not return a valid chat room.");
            }

            navigate("/seller/chats", {
                state: {
                    chatId: chatRoom.id,
                },
            });

        } catch (err) {
            console.error("Failed to open chat:", err);

            setChatError(
                err.response?.data?.message ||
                err.message ||
                "Unable to open chat. Please try again."
            );
        } finally {
            setIsOpeningChat(false);
        }
    };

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
    const acceptedBid = bids.find(bid => getBidStatus(bid) === "ACCEPTED");
    const highestBidId = highestBid ? getBidId(highestBid) : null;
    const highestBidRecord = highestBidId == null
        ? highestBid
        : bids.find(bid => String(getBidId(bid)) === String(highestBidId)) ?? highestBid;
    const highestBidStatus = highestBidRecord
        ? getBidStatus(highestBidRecord)
        : "PENDING";
    const canLockBid = timeRemaining != null &&
        timeRemaining > 0 &&
        bids.length > 0 &&
        highestBid != null &&
        highestBidStatus === "PENDING";
    const canDecideHighestBid = deadlinePassed &&
        bids.length > 0 &&
        highestBid != null &&
        highestBidStatus === "PENDING";

    const updateHighestBidStatus = async status => {
        if (isUpdatingBid) {
            return;
        }

        if (highestBidId == null) {
            setBidActionError("Unable to update this bid because its ID is unavailable.");
            return;
        }

        const highestBidExists = bids.some(
            bid => String(getBidId(bid)) === String(highestBidId)
        );
        const otherBids = bids.filter(
            bid => String(getBidId(bid)) !== String(highestBidId)
        );
        const collectorId = getCollectorId(highestBidRecord);

        if (!highestBidExists || (
            status === "ACCEPTED" &&
            (
                otherBids.some(bid => getBidId(bid) == null) ||
                user?.userId == null ||
                collectorId == null
            )
        )) {
            setBidActionError(status === "ACCEPTED"
                ? "Unable to accept this bid because required bid or user information is unavailable."
                : "Unable to update this bid because one or more bid IDs are unavailable.");
            return;
        }

        setIsUpdatingBid(true);
        setBidActionError("");

        try {
            await Promise.all([
                bidService.updateBidStatus(
                    highestBidId,
                    status,
                    status === "ACCEPTED" ? user.userId : null,
                    status === "ACCEPTED" ? collectorId : null
                ),
                ...(status === "ACCEPTED"
                    ? otherBids.map(bid =>
                        bidService.updateBidStatus(getBidId(bid), "REJECTED")
                    )
                    : [])
            ]);
            setReloadCount(count => count + 1);
        } catch (bidActionRequestError) {
            console.error("Failed to update the highest product bid:", bidActionRequestError);
            setBidActionError(
                bidActionRequestError.response?.data?.message ||
                bidActionRequestError.response?.data?.detail ||
                "Unable to update the highest bid. Please try again."
            );
            setReloadCount(count => count + 1);
        } finally {
            setIsUpdatingBid(false);
        }
    };

    const lockHighestBid = () => {
        if (canLockBid) {
            updateHighestBidStatus("ACCEPTED");
        }
    };

    const decideHighestBid = status => {
        if (canDecideHighestBid) {
            updateHighestBidStatus(status);
        }
    };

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

            <div className="seller-bids-notice">
                <p role="status">
                    Bids will be accepted once the deadline is over, or lock one early if you like it.
                </p>
                {canLockBid && (
                    <div className="seller-bids-lock-actions">
                        <button
                            className="seller-bids-lock-button"
                            type="button"
                            onClick={lockHighestBid}
                            disabled={isUpdatingBid}
                        >
                            {isUpdatingBid ? "Locking..." : "Lock Bid"}
                        </button>
                        <button
                            className="seller-bids-info-button"
                            type="button"
                            aria-label="What does Lock Bid do?"
                            aria-expanded={showLockInfo}
                            aria-controls="seller-bids-lock-info"
                            onClick={() => setShowLockInfo(visible => !visible)}
                        >
                            <Info size={16} aria-hidden="true" />
                        </button>
                        {showLockInfo && (
                            <span id="seller-bids-lock-info" role="status">
                                A way to lock a bid if you like it.
                            </span>
                        )}
                    </div>
                )}
            </div>

            {canDecideHighestBid && (
                <div
                    className="seller-bids-decision-actions"
                    role="group"
                    aria-label="Decide on highest bid"
                >
                    <p>The bidding deadline has passed. Accept or reject the highest bid.</p>
                    <div>
                        <button
                            className="seller-bids-decision-button seller-bids-decision-button--accept"
                            type="button"
                            onClick={() => decideHighestBid("ACCEPTED")}
                            disabled={isUpdatingBid}
                        >
                            {isUpdatingBid ? "Updating..." : "Accept Highest Bid"}
                        </button>
                        <button
                            className="seller-bids-decision-button seller-bids-decision-button--reject"
                            type="button"
                            onClick={() => decideHighestBid("REJECTED")}
                            disabled={isUpdatingBid}
                        >
                            {isUpdatingBid ? "Updating..." : "Reject Highest Bid"}
                        </button>
                    </div>
                </div>
            )}

            {bidActionError && (
                <div className="seller-bids-message seller-bids-error" role="alert">
                    <p>{bidActionError}</p>
                </div>
            )}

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
                    <section
                        className={`seller-bids-highest${acceptedBid ? " seller-bids-highest--accepted" : ""}`}
                        aria-label={acceptedBid ? "Accepted highest bid" : "Highest bid"}
                    >
                        <span>
                            {acceptedBid ? "Accepted highest bid" : "Current highest bidding price"}
                        </span>
                        <strong>
                            {bids.length === 0
                                ? "No bids yet"
                                : formatAmount(
                                    acceptedBid?.bidPrice ??
                                    acceptedBid?.BidPrice ??
                                    highestBid?.bidPrice ??
                                    highestBid?.BidPrice
                                )}
                        </strong>
                        {acceptedBid && (
                            <span className="seller-bids-highest-status">Accepted</span>
                        )}
                    </section>

                    {chatError && (
                        <p className="seller-bids-error" role="alert">
                            {chatError}
                        </p>
                    )}
                    
                    <section className="seller-bids-list-section" aria-labelledby="seller-bids-list-heading">
                        <div className="seller-bids-list-header">
                            <h2 id="seller-bids-list-heading">All bids</h2>
                            <span>{bids.length} {bids.length === 1 ? "bid" : "bids"}</span>
                        </div>

                        {bids.length > 0 ? (
                            <ol className="seller-bids-list">
                                {bids.map((bid, index) => {
                                    const status = getBidStatus(bid);
                                    const statusClass = status === "ACCEPTED"
                                        ? "accepted"
                                        : status === "REJECTED"
                                            ? "rejected"
                                            : "pending";

                                    return (
                                        <li
                                            className={statusClass === "accepted"
                                                ? "seller-bids-list-item--accepted"
                                                : undefined}
                                            key={getBidId(bid) ?? index}
                                        >
                                            <span>Bid {index + 1}</span>
                                            <strong>{formatAmount(bid.bidPrice ?? bid.BidPrice)}</strong>
                                            <span className={`seller-bids-status seller-bids-status--${statusClass}`}>
                                                {status}
                                            </span>

                                            {status === "ACCEPTED" && (
                                                <button
                                                    type="button"
                                                    className="seller-bids-open-chat-button"
                                                    onClick={() => handleOpenChat(bid)}
                                                    disabled={isOpeningChat}
                                                >
                                                    {isOpeningChat ? "Opening..." : "Open Chat"}
                                                </button>
                                            )}
                                        </li>
                                    );
                                })}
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
