import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";

import {
    getMyDeliveries,
    getDeliveryById,
    acceptDelivery,
    startPickup,
    completeDelivery,
    cancelDelivery,
    failDelivery
} from "../../services/deliveryService";

import { getUsersByIds } from "../../services/userServices";
import { getProductsByIds } from "../../services/productService";

import CollectorPickupStats from "../../components/collector/pickup/CollectorPickupStats";
import CollectorPickupToolbar from "../../components/collector/pickup/CollectorPickupToolbar";
import CollectorPickupList from "../../components/collector/pickup/CollectorPickupList";
import AcceptPickupModal from "../../components/collector/pickup/AcceptPickupModal";
import CollectorPickupDetailsModal from "../../components/collector/pickup/CollectorPickupDetailsModal";
import DeliveryReasonModal from "../../components/collector/pickup/DeliveryReasonModal";

import "../../Styles/seller/sellerPickups.css";

function getId(delivery) {
    return delivery.id ?? delivery.Id;
}

function getStatus(delivery) {
    return delivery.status ?? delivery.Status;
}

function getProductId(delivery) {
    return delivery.productId ?? delivery.ProductId;
}

function getSellerId(delivery) {
    return Number(delivery.sellerId ?? delivery.SellerId);
}

function getAddress(delivery) {
    return delivery.pickupAddress ?? delivery.PickupAddress ?? "";
}

function getErrorMessage(error, fallback) {
    return (
        error.response?.data?.message ||
        error.response?.data?.detail ||
        fallback
    );
}

function CollectorPickups() {
    const [deliveries, setDeliveries] = useState([]);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");

    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");

    const [selectedDelivery, setSelectedDelivery] = useState(null);
    const [acceptTarget, setAcceptTarget] = useState(null);
    const [reasonTarget, setReasonTarget] = useState(null);

    const [reason, setReason] = useState("");

    // Fetch deliveries, sellers and products
    const fetchDeliveries = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            // 1. Fetch deliveries
            const result = await getMyDeliveries();

            const deliveryList = Array.isArray(result)
                ? result
                : [];

            // 2. Extract unique seller IDs
            const sellerIds = [
                ...new Set(
                    deliveryList
                        .map(getSellerId)
                        .filter(id => Number.isInteger(id) && id > 0)
                )
            ];

            // 3. Extract unique product IDs
            const productIds = [
                ...new Set(
                    deliveryList
                        .map(getProductId)
                        .filter(id => typeof id === "string" && id.trim())
                        .map(id => id.trim())
                )
            ];

            // 4. Fetch sellers and products independently
            let sellers = [];
            let products = [];

            const [sellerResponse, productResponse] = await Promise.allSettled([
                sellerIds.length > 0
                    ? getUsersByIds(sellerIds)
                    : Promise.resolve([]),

                productIds.length > 0
                    ? getProductsByIds(productIds)
                    : Promise.resolve([])
            ]);

            if (sellerResponse.status === "fulfilled") {
                sellers = Array.isArray(sellerResponse.value)
                    ? sellerResponse.value
                    : [];
            } else {
                console.error(
                    "Unable to load seller information:",
                    sellerResponse.reason
                );
            }

            if (productResponse.status === "fulfilled") {
                products = Array.isArray(productResponse.value)
                    ? productResponse.value
                    : [];
            } else {
                console.error(
                    "Unable to load product information:",
                    productResponse.reason
                );
            }

            // 5. Create seller lookup map
            const sellerMap = new Map(
                sellers.map(seller => [
                    Number(seller.id ?? seller.Id),
                    seller
                ])
            );

            // 6. Create product lookup map
            const productMap = new Map(
                products.map(product => [
                    String(product.id ?? product.Id).toLowerCase(),
                    product
                ])
            );

            // 7. Attach seller and product information to deliveries
            const enrichedDeliveries = deliveryList.map(delivery => {
                const productId = getProductId(delivery);

                return {
                    ...delivery,

                    seller:
                        sellerMap.get(getSellerId(delivery)) ?? null,

                    product:
                        productMap.get(
                            String(productId ?? "").toLowerCase()
                        ) ?? null
                };
            });

            setDeliveries(enrichedDeliveries);

        } catch (err) {
            setError(
                getErrorMessage(
                    err,
                    "Unable to load your deliveries."
                )
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDeliveries();
    }, [fetchDeliveries]);

    // Dashboard statistics
    const stats = useMemo(() => ({
        total: deliveries.length,

        pending: deliveries.filter(
            delivery => getStatus(delivery) === "Requested"
        ).length,

        active: deliveries.filter(
            delivery =>
                ["Accepted", "Pickup"].includes(getStatus(delivery))
        ).length,

        completed: deliveries.filter(
            delivery => getStatus(delivery) === "Delivered"
        ).length
    }), [deliveries]);

    // Search and filter
    const filteredDeliveries = useMemo(() => {
        const query = search.trim().toLowerCase();

        return deliveries.filter(delivery => {
            const id = String(getId(delivery) ?? "");
            const productId = String(getProductId(delivery) ?? "");

            const address = getAddress(delivery).toLowerCase();

            const sellerName = (
                delivery.seller?.name ??
                delivery.seller?.Name ??
                ""
            ).toLowerCase();

            const productName = (
                delivery.product?.name ??
                delivery.product?.Name ??
                ""
            ).toLowerCase();

            const status = getStatus(delivery);

            const matchesSearch =
                id.toLowerCase().includes(query) ||
                productId.toLowerCase().includes(query) ||
                productName.includes(query) ||
                address.includes(query) ||
                sellerName.includes(query);

            const matchesFilter =
                activeFilter === "All" ||
                status === activeFilter;

            return matchesSearch && matchesFilter;
        });
    }, [deliveries, search, activeFilter]);

    // Attach previously fetched seller and product information
    // to delivery details
    const enrichDeliveryDetails = (details, originalDelivery) => {
        const existingDelivery = deliveries.find(
            delivery => getId(delivery) === getId(details)
        );

        return {
            ...details,

            seller:
                existingDelivery?.seller ??
                originalDelivery?.seller ??
                null,

            product:
                existingDelivery?.product ??
                originalDelivery?.product ??
                null
        };
    };

    // Load full delivery details
    const fetchDeliveryDetails = async (id, originalDelivery) => {
        try {
            setActionError("");

            const result = await getDeliveryById(id);

            return enrichDeliveryDetails(
                result,
                originalDelivery
            );

        } catch (err) {
            setActionError(
                getErrorMessage(
                    err,
                    "Unable to load delivery details."
                )
            );

            return null;
        }
    };

    // View details
    const handleViewDetails = async delivery => {
        const details = await fetchDeliveryDetails(
            getId(delivery),
            delivery
        );

        if (details) {
            setSelectedDelivery(details);
        } else {
            alert("Unable to load delivery details.");
        }
    };

    // Open accept modal
    const handleOpenAccept = async delivery => {
        const details = await fetchDeliveryDetails(
            getId(delivery),
            delivery
        );

        if (details) {
            setAcceptTarget(details);
            setActionError("");
        } else {
            alert("Unable to load delivery schedules.");
        }
    };

    // Accept delivery
    const handleAccept = async scheduleOptionId => {
        try {
            setSubmitting(true);
            setActionError("");

            await acceptDelivery(
                getId(acceptTarget),
                {
                    scheduleOptionId: Number(scheduleOptionId)
                }
            );

            setAcceptTarget(null);

            await fetchDeliveries();

        } catch (err) {
            setActionError(
                getErrorMessage(
                    err,
                    "Unable to accept delivery."
                )
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Start pickup
    const handleStartPickup = async delivery => {
        const confirmed = window.confirm(
            `Are you sure you want to start pickup for delivery #${getId(delivery)}?`
        );

        if (!confirmed) return;

        try {
            setSubmitting(true);

            await startPickup(getId(delivery));

            await fetchDeliveries();

        } catch (err) {
            alert(
                getErrorMessage(err, "Unable to start pickup.")
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Complete delivery
    const handleComplete = async delivery => {
        const confirmed = window.confirm(
            `Are you sure you want to complete delivery #${getId(delivery)}?`
        );

        if (!confirmed) return;

        try {
            setSubmitting(true);

            await completeDelivery(getId(delivery));

            await fetchDeliveries();

        } catch (err) {
            alert(
                getErrorMessage(err, "Unable to complete delivery.")
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Open cancel/fail reason modal
    const handleOpenReason = (delivery, type) => {
        setReason("");
        setActionError("");

        setReasonTarget({
            delivery,
            type
        });
    };

    // Submit cancel/fail
    const handleReasonSubmit = async () => {
        if (!reason.trim()) {
            setActionError("Please provide a reason.");
            return;
        }

        try {
            setSubmitting(true);
            setActionError("");

            const id = getId(reasonTarget.delivery);

            if (reasonTarget.type === "cancel") {
                await cancelDelivery(id, {
                    reason: reason.trim()
                });
            } else {
                await failDelivery(id, {
                    reason: reason.trim()
                });
            }

            setReasonTarget(null);
            setReason("");

            await fetchDeliveries();

        } catch (err) {
            setActionError(
                getErrorMessage(
                    err,
                    reasonTarget.type === "cancel"
                        ? "Unable to cancel delivery."
                        : "Unable to mark delivery as failed."
                )
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="seller-pickups">

            {/* Page Header */}
            <div className="pickup-page-header">
                <div>
                    <h1>My Pickups</h1>
                    <p>
                        Manage your assigned deliveries and pickup requests.
                    </p>
                </div>
            </div>

            {/* Statistics */}
            <CollectorPickupStats stats={stats} />

            {/* Main Content */}
            <div className="pickup-content">

                <div className="pickup-list-header">
                    <div>
                        <h2>Assigned Deliveries</h2>
                        <p>
                            View and manage deliveries assigned to you.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="pickup-refresh-btn"
                        onClick={fetchDeliveries}
                        disabled={loading}
                        title="Refresh deliveries"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "spin" : ""}
                        />
                    </button>
                </div>

                {/* Search and Filters */}
                <CollectorPickupToolbar
                    search={search}
                    onSearchChange={setSearch}
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                />

                {/* Delivery List */}
                <CollectorPickupList
                    deliveries={filteredDeliveries}
                    loading={loading}
                    error={error}
                    onRetry={fetchDeliveries}
                    onAccept={handleOpenAccept}
                    onStartPickup={handleStartPickup}
                    onComplete={handleComplete}
                    onCancel={delivery =>
                        handleOpenReason(delivery, "cancel")
                    }
                    onFail={delivery =>
                        handleOpenReason(delivery, "fail")
                    }
                    onViewDetails={handleViewDetails}
                />

            </div>

            {/* Accept Delivery Modal */}
            {acceptTarget && (
                <AcceptPickupModal
                    delivery={acceptTarget}
                    loading={submitting}
                    error={actionError}
                    onClose={() => {
                        setAcceptTarget(null);
                        setActionError("");
                    }}
                    onSubmit={handleAccept}
                />
            )}

            {/* Delivery Details Modal */}
            {selectedDelivery && (
                <CollectorPickupDetailsModal
                    delivery={selectedDelivery}
                    onClose={() => setSelectedDelivery(null)}
                />
            )}

            {/* Cancel / Fail Modal */}
            {reasonTarget && (
                <DeliveryReasonModal
                    title={
                        reasonTarget.type === "cancel"
                            ? "Cancel Delivery"
                            : "Mark Delivery as Failed"
                    }
                    description={
                        reasonTarget.type === "cancel"
                            ? "Please provide a reason for cancelling this delivery."
                            : "Please explain why this delivery could not be completed."
                    }
                    reason={reason}
                    onReasonChange={setReason}
                    loading={submitting}
                    error={actionError}
                    onClose={() => {
                        setReasonTarget(null);
                        setReason("");
                        setActionError("");
                    }}
                    onSubmit={handleReasonSubmit}
                />
            )}

        </div>
    );
}

export default CollectorPickups;
