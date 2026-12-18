
import AvailableDeliveryCard from "./AvailableDeliveryCard";

const AvailableDeliveryList = ({
    deliveries,
    loading,
    error,
    acceptingId,
    onAccept,
    onViewDetails,
    onRetry
}) => {
    if (loading) {
        return (
            <div className="pickup-message">
                Loading available deliveries...
            </div>
        );
    }

    if (error) {
        return (
            <div className="pickup-message error">
                <p>{error}</p>
                <button
                    className="pickup-secondary-btn"
                    onClick={onRetry}
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (!deliveries || deliveries.length === 0) {
        return (
            <div className="pickup-message">
                No available deliveries at the moment.
            </div>
        );
    }

    return (
        <div className="pickup-grid">
            {deliveries.map((delivery) => {
                const id = delivery.id ?? delivery.Id;

                return (
                    <AvailableDeliveryCard
                        key={id}
                        delivery={delivery}
                        onAccept={onAccept}
                        onViewDetails={onViewDetails}
                        accepting={acceptingId === id}
                    />
                );
            })}
        </div>
    );
};

export default AvailableDeliveryList;
