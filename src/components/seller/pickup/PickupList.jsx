import { RefreshCw, AlertCircle, Package } from "lucide-react";
import PickupCard from "./PickupCard";

function PickupList({
    loading,
    error,
    deliveries,
    filteredDeliveries,
    onRetry,
    onViewDetails,
    onCancel
}) {
    if (loading) {
        return (
            <div className="pickup-message">
                <RefreshCw className="spin" size={25} />
                <p>Loading your pickups...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="pickup-message error">
                <AlertCircle size={24} />
                <p>{error}</p>
                <button onClick={onRetry}>Try again</button>
            </div>
        );
    }

    if (filteredDeliveries.length === 0) {
        return (
            <div className="pickup-message">
                <Package size={40} />
                <h3>No pickups found</h3>
                <p>
                    {deliveries.length === 0
                        ? "You haven't created any pickup requests yet."
                        : "Try changing your search or filters."}
                </p>
            </div>
        );
    }

    return (
        <div className="pickup-grid">
            {filteredDeliveries.map(delivery => (
                <PickupCard
                    key={delivery.id ?? delivery.Id}
                    delivery={delivery}
                    onViewDetails={onViewDetails}
                    onCancel={onCancel}
                />
            ))}
        </div>
    );
}

export default PickupList;