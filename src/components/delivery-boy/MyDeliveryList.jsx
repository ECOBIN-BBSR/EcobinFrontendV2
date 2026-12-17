
import MyDeliveryCard from "./MyDeliveryCard";

const MyDeliveryList = ({
    deliveries,
    loading,
    error,
    processingId,
    onPickup,
    onStartTransportation,
    onFail,
    onViewDetails,
    onRetry
}) => {
    if (loading) {
        return (
            <div className="pickup-message">
                Loading your deliveries...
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
                You don't have any assigned deliveries yet.
            </div>
        );
    }

    return (
        <div className="pickup-grid">
            {deliveries.map((delivery) => {
                const id = delivery.id ?? delivery.Id;

                return (
                    <MyDeliveryCard
                        key={id}
                        delivery={delivery}
                        onPickup={onPickup}
                        onStartTransportation={onStartTransportation}
                        onFail={onFail}
                        onViewDetails={onViewDetails}
                        loading={processingId === id}
                    />
                );
            })}
        </div>
    );
};

export default MyDeliveryList;
