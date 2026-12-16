import { useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";

import {
    getMyDeliveries,
    getDeliveryById,
    createDelivery,
    cancelDelivery
} from "../../services/deliveryService";

import { getProductsByUser } from "../../services/productService";
import { useAuth } from "../../context/AuthContext";
import { getAllCollectors } from "../../services/userServices";
import PickupStats from "../../components/seller/pickup/PickupStats";
import PickupToolbar from "../../components/seller/pickup/PickupToolbar";
import PickupList from "../../components/seller/pickup/PickupList";
import CreatePickupModal from "../../components/seller/pickup/CreatePickupModal";
import PickupDetailsModal from "../../components/seller/pickup/PickupDetailsModal";
import CancelPickupModal from "../../components/seller/pickup/CancelPickupModal";

import "../../Styles/seller/sellerPickups.css";

const emptySchedule = () => ({
    startAt: "",
    endAt: ""
});

function SellerPickups() {
    const { user } = useAuth();

    const [deliveries, setDeliveries] = useState([]);
    const [products, setProducts] = useState([]);
    const [collectors, setCollectors] = useState([]);

    const [loading, setLoading] = useState(true);
    const [productsLoading, setProductsLoading] = useState(false);
    const [collectorsLoading, setCollectorsLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");
    const [productsError, setProductsError] = useState("");
    const [collectorsError, setCollectorsError] = useState("");

    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedDelivery, setSelectedDelivery] = useState(null);
    const [cancelTarget, setCancelTarget] = useState(null);
    const [cancelReason, setCancelReason] = useState("");

    const [form, setForm] = useState({
        productId: "",
        collectorId: "",
        pickupAddress: "",
        notes: "",
        proposedSchedules: [emptySchedule()]
    });

    // Fetch seller deliveries
    const fetchDeliveries = async () => {
        try {
            setLoading(true);
            setError("");

            const result = await getMyDeliveries();

            setDeliveries(Array.isArray(result) ? result : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your pickup requests."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDeliveries();
    }, []);

    // Fetch seller products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setProductsLoading(true);
                setProductsError("");

                const result = await getProductsByUser(user.userId);

                setProducts(Array.isArray(result) ? result : []);
            } catch (err) {
                setProductsError(
                    err.response?.data?.message ||
                    "Unable to load your products."
                );
            } finally {
                setProductsLoading(false);
            }
        };

        if (user?.userId) {
            fetchProducts();
        } else {
            setProducts([]);
            setProductsLoading(false);
        }
    }, [user?.userId]);

    // Fetch all collectors
    useEffect(() => {
        const fetchCollectors = async () => {
            try {
                setCollectorsLoading(true);
                setCollectorsError("");

                const result = await getAllCollectors();

                setCollectors(Array.isArray(result) ? result : []);
            } catch (err) {
                setCollectorsError(
                    err.response?.data?.message ||
                    "Unable to load collectors."
                );
            } finally {
                setCollectorsLoading(false);
            }
        };

        fetchCollectors();
    }, []);

    // Dashboard statistics
    const stats = useMemo(() => ({
        total: deliveries.length,

        pending: deliveries.filter(
            d => (d.status ?? d.Status) === "Requested"
        ).length,

        active: deliveries.filter(
            d => ["Accepted", "Pickup"].includes(d.status ?? d.Status)
        ).length,

        completed: deliveries.filter(
            d => (d.status ?? d.Status) === "Delivered"
        ).length
    }), [deliveries]);

    const enrichedDeliveries = useMemo(() => {

        const productsMap = new Map(
            products.map(product => [
                product.id,
                product
            ])
        );

        const collectorsMap = new Map(
            collectors.map(collector => [
                Number(collector.id),
                collector
            ])
        );

        return deliveries.map(delivery => {

            const productId = delivery.productId ?? delivery.ProductId;
            const collectorId = delivery.collectorId ?? delivery.CollectorId;

            return {
                ...delivery,

                product: productsMap.get(productId) ?? null,

                collector: collectorsMap.get(
                    Number(collectorId)
                ) ?? null
            };
        });

    }, [deliveries, products, collectors]);

    const filteredDeliveries = useMemo(() => {

        return enrichedDeliveries.filter(delivery => {

            const id = String(delivery.id ?? delivery.Id ?? "");

            const productId = String(
                delivery.productId ?? delivery.ProductId ?? ""
            );

            const productName = delivery.product?.name ?? "";

            const status = delivery.status ?? delivery.Status;

            const query = search.trim().toLowerCase();

            const matchesSearch =
                id.toLowerCase().includes(query) ||
                productId.toLowerCase().includes(query) ||
                productName.toLowerCase().includes(query);

            const matchesFilter =
                activeFilter === "All" || status === activeFilter;

            return matchesSearch && matchesFilter;

        });

    }, [enrichedDeliveries, search, activeFilter]);

    // Form updates
    const updateForm = (field, value) => {
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const updateSchedule = (index, field, value) => {
        setForm(prev => ({
            ...prev,
            proposedSchedules: prev.proposedSchedules.map((schedule, i) =>
                i === index
                    ? { ...schedule, [field]: value }
                    : schedule
            )
        }));
    };

    const addSchedule = () => {
        setForm(prev => ({
            ...prev,
            proposedSchedules: [
                ...prev.proposedSchedules,
                emptySchedule()
            ]
        }));
    };

    const removeSchedule = index => {
        setForm(prev => ({
            ...prev,
            proposedSchedules: prev.proposedSchedules.filter(
                (_, i) => i !== index
            )
        }));
    };

    const resetForm = () => {
        setForm({
            productId: "",
            collectorId: "",
            pickupAddress: "",
            notes: "",
            proposedSchedules: [emptySchedule()]
        });
    };

    const closeCreateModal = () => {
        setShowCreateModal(false);
        resetForm();
    };

    // Create pickup
    const handleCreatePickup = async e => {
        e.preventDefault();

        if (!form.productId || !form.collectorId || !form.pickupAddress.trim()) {
            alert("Please complete all required fields.");
            return;
        }

        const validSchedules = form.proposedSchedules.every(schedule =>
            schedule.startAt &&
            schedule.endAt &&
            new Date(schedule.startAt) < new Date(schedule.endAt)
        );

        if (!validSchedules) {
            alert("Please provide valid schedule start and end times.");
            return;
        }

        try {
            setSubmitting(true);

            const payload = {
                productId: form.productId,
                collectorId: Number(form.collectorId),
                pickupAddress: form.pickupAddress.trim(),
                notes: form.notes.trim() || null,
                proposedSchedules: form.proposedSchedules.map(schedule => ({
                    startAt: new Date(schedule.startAt).toISOString(),
                    endAt: new Date(schedule.endAt).toISOString()
                }))
            };

            await createDelivery(payload);

            closeCreateModal();
            await fetchDeliveries();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to create pickup request."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleViewDetails = async (delivery) => {
        try {
            const id = delivery.id ?? delivery.Id;

            // Fetch complete delivery information
            const details = await getDeliveryById(id);

            // Find the already-enriched delivery from your existing list
            const enrichedDelivery = enrichedDeliveries.find(
                d => Number(d.id ?? d.Id) === Number(id)
            );

            // Preserve the collector information from the enriched list
            setSelectedDelivery({
                ...details,
                collector:
                    details.collector ??
                    details.Collector ??
                    enrichedDelivery?.collector ??
                    null
            });

        } catch (err) {
            console.error("Unable to fetch delivery details:", err);

            alert(
                err.response?.data?.message ||
                "Unable to load pickup details."
            );
        }
    };

    // Cancel pickup
    const handleCancelPickup = async () => {
        if (!cancelReason.trim()) {
            alert("Please provide a cancellation reason.");
            return;
        }

        try {
            setSubmitting(true);

            await cancelDelivery(cancelTarget.id, {
                reason: cancelReason.trim()
            });

            setCancelTarget(null);
            setCancelReason("");

            await fetchDeliveries();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to cancel pickup."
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
                    <h1>Pickups</h1>
                    <p>Manage and track your product pickup requests.</p>
                </div>

                <button
                    className="pickup-primary-btn"
                    onClick={() => setShowCreateModal(true)}
                    type="button"
                >
                    <Plus size={18} />
                    New Pickup
                </button>
            </div>

            {/* Statistics */}
            <PickupStats stats={stats} />

            {/* Pickup Content */}
            <div className="pickup-content">

                <div className="pickup-list-header">
                    <div>
                        <h2>Your Pickup Requests</h2>
                        <p>View and manage all your pickups.</p>
                    </div>

                    <button
                        className="pickup-refresh-btn"
                        onClick={fetchDeliveries}
                        disabled={loading}
                        title="Refresh"
                        type="button"
                    >
                        <RefreshCw size={17} />
                    </button>
                </div>

                <PickupToolbar
                    search={search}
                    setSearch={setSearch}
                    activeFilter={activeFilter}
                    setActiveFilter={setActiveFilter}
                />

                <PickupList
                    loading={loading}
                    error={error}
                    deliveries={enrichedDeliveries}
                    filteredDeliveries={filteredDeliveries}
                    onRetry={fetchDeliveries}
                    onViewDetails={handleViewDetails}
                    onCancel={setCancelTarget}
                />
            </div>

            {/* Create Pickup Modal */}
            {showCreateModal && (
                <CreatePickupModal
                    form={form}
                    products={products}
                    productsLoading={productsLoading}
                    productsError={productsError}
                    collectors={collectors}
                    collectorsLoading={collectorsLoading}
                    collectorsError={collectorsError}
                    submitting={submitting}
                    onClose={closeCreateModal}
                    onSubmit={handleCreatePickup}
                    onUpdateForm={updateForm}
                    onUpdateSchedule={updateSchedule}
                    onAddSchedule={addSchedule}
                    onRemoveSchedule={removeSchedule}
                />
            )}

            {/* Pickup Details Modal */}
            {selectedDelivery && (
                <PickupDetailsModal
                    delivery={selectedDelivery}
                    onClose={() => setSelectedDelivery(null)}
                />
            )}

            {/* Cancel Pickup Modal */}
            {cancelTarget && (
                <CancelPickupModal
                    cancelTarget={cancelTarget}
                    cancelReason={cancelReason}
                    setCancelReason={setCancelReason}
                    submitting={submitting}
                    onClose={() => {
                        setCancelTarget(null);
                        setCancelReason("");
                    }}
                    onConfirm={handleCancelPickup}
                />
            )}

        </div>
    );
}

export default SellerPickups;