import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

import {
    confirmPickup,
    startTransportation,
    reportDeliveryFailure
} from "../../services/deliveryBoyService";

import {
    getMyDeliveries
} from "../../services/deliveryService";

import MyDeliveryList from "../../components/delivery-boy/MyDeliveryList";
import DeliveryBoyDetailsModal from "../../components/delivery-boy/DeliveryBoyDetailsModal";
import DeliveryFailureModal from "../../components/delivery-boy/DeliveryFailureModal";
import { enrichDeliveries } from "../../services/deliveryEnrichmentService";
import "../../Styles/delivery-boy/delivery-boy.css";

const MyDeliveries = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [selectedDelivery, setSelectedDelivery] = useState(null);
    const [failureDelivery, setFailureDelivery] = useState(null);

    const [loading, setLoading] = useState(true);
    const [processingId, setProcessingId] = useState(null);
    const [failureLoading, setFailureLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchDeliveries = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getMyDeliveries();

            const deliveryData = Array.isArray(data) ? data : [];

            const enrichedData = await enrichDeliveries(deliveryData);

            setDeliveries(enrichedData);
        } catch (err) {
            console.error("Failed to fetch my deliveries:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load your deliveries."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDeliveries();
    }, []);

    const handlePickup = async (deliveryId) => {
        try {
            setProcessingId(deliveryId);
            setError("");

            await confirmPickup(deliveryId);

            await fetchDeliveries();
        } catch (err) {
            console.error("Failed to confirm pickup:", err);

            setError(
                err.response?.data?.message ||
                "Unable to confirm pickup. Please try again."
            );
        } finally {
            setProcessingId(null);
        }
    };

    const handleStartTransportation = async (deliveryId) => {
        try {
            setProcessingId(deliveryId);
            setError("");

            await startTransportation(deliveryId);

            await fetchDeliveries();
        } catch (err) {
            console.error("Failed to start transportation:", err);

            setError(
                err.response?.data?.message ||
                "Unable to start transportation. Please try again."
            );
        } finally {
            setProcessingId(null);
        }
    };

    const handleReportFailure = async (reason) => {
        if (!failureDelivery) return;

        const deliveryId =
            failureDelivery.id ?? failureDelivery.Id;

        try {
            setFailureLoading(true);
            setError("");

            await reportDeliveryFailure(deliveryId, {
                reason: reason
            });

            setFailureDelivery(null);

            await fetchDeliveries();
        } catch (err) {
            console.error("Failed to report delivery failure:", err);

            setError(
                err.response?.data?.message ||
                "Unable to report delivery failure. Please try again."
            );
        } finally {
            setFailureLoading(false);
        }
    };

    return (
        <div className="pickup-page">
            <div className="pickup-header">
                <div>
                    <h1>My Deliveries</h1>
                    <p>
                        Manage your assigned deliveries and update their progress.
                    </p>
                </div>

                <button
                    className="pickup-secondary-btn"
                    onClick={fetchDeliveries}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div className="pickup-content">
                <MyDeliveryList
                    deliveries={deliveries}
                    loading={loading}
                    error={error}
                    processingId={processingId}
                    onPickup={handlePickup}
                    onStartTransportation={handleStartTransportation}
                    onFail={setFailureDelivery}
                    onViewDetails={setSelectedDelivery}
                    onRetry={fetchDeliveries}
                />
            </div>

            {selectedDelivery && (
                <DeliveryBoyDetailsModal
                    delivery={selectedDelivery}
                    onClose={() => setSelectedDelivery(null)}
                    showAccept={false}
                />
            )}

            {failureDelivery && (
                <DeliveryFailureModal
                    delivery={failureDelivery}
                    onClose={() => setFailureDelivery(null)}
                    onSubmit={handleReportFailure}
                    loading={failureLoading}
                />
            )}
        </div>
    );
};

export default MyDeliveries;
