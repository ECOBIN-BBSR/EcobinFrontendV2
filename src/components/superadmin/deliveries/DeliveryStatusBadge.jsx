
function DeliveryStatusBadge({ status }) {

    const statusClasses = {
        Requested: "requested",
        Accepted: "accepted",
        Pickup: "pickup",
        InTransit: "in-transit",
        Delivered: "delivered",
        Cancelled: "cancelled",
        Failed: "failed"
    };

    return (
        <span
            className={`delivery-status-badge ${
                statusClasses[status] || "unknown"
            }`}
        >
            {status || "Unknown"}
        </span>
    );
}

export default DeliveryStatusBadge;
