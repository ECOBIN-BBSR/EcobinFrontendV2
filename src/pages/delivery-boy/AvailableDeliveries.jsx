import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

import {
    getAvailableDeliveries,
    acceptDeliveryAssignment
} from "../../services/deliveryBoyService";

import AvailableDeliveryList from "../../components/delivery-boy/AvailableDeliveryList";
import DeliveryBoyDetailsModal from "../../components/delivery-boy/DeliveryBoyDetailsModal";
import { enrichDeliveries } from "../../services/deliveryEnrichmentService";
import "../../Styles/delivery-boy/delivery-boy.css";

const AvailableDeliveries = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [selectedDelivery, setSelectedDelivery] = useState(null);

    const [loading, setLoading] = useState(true);
    const [acceptingId, setAcceptingId] = useState(null);
    const [error, setError] = useState("");

    const fetchDeliveries = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAvailableDeliveries();

            const deliveryData = Array.isArray(data) ? data : [];

            const enrichedData = await enrichDeliveries(deliveryData);

            setDeliveries(enrichedData);
        } catch (err) {
            console.error("Failed to fetch available deliveries:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load available deliveries."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDeliveries();
    }, []);

    const handleAccept = async (deliveryId) => {
        try {
            setAcceptingId(deliveryId);
            setError("");

            await acceptDeliveryAssignment(deliveryId);

            setDeliveries((previous) =>
                previous.filter(
                    (delivery) =>
                        (delivery.id ?? delivery.Id) !== deliveryId
                )
            );

            setSelectedDelivery(null);
        } catch (err) {
            console.error("Failed to accept delivery:", err);

            setError(
                err.response?.data?.message ||
                "Unable to accept this delivery. Please try again."
            );
        } finally {
            setAcceptingId(null);
        }
    };

    return (
        <div className="pickup-page">
            <div className="pickup-header">
                <div>
                    <h1>Available Deliveries</h1>
                    <p>
                        Browse and accept deliveries waiting for a Delivery Boy.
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
                <AvailableDeliveryList
                    deliveries={deliveries}
                    loading={loading}
                    error={error}
                    acceptingId={acceptingId}
                    onAccept={handleAccept}
                    onViewDetails={setSelectedDelivery}
                    onRetry={fetchDeliveries}
                />
            </div>

            {selectedDelivery && (
                <DeliveryBoyDetailsModal
                    delivery={selectedDelivery}
                    onClose={() => setSelectedDelivery(null)}
                    onAccept={handleAccept}
                    accepting={
                        acceptingId ===
                        (selectedDelivery.id ?? selectedDelivery.Id)
                    }
                />
            )}
        </div>
    );
};

export default AvailableDeliveries;
