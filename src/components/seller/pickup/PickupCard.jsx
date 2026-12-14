import {
    Package,
    Truck,
    MapPin,
    CalendarDays,
    Eye,
    X
} from "lucide-react";

const getValue = (obj, ...keys) => {
    for (const key of keys) {
        if (obj?.[key] !== undefined && obj?.[key] !== null) {
            return obj[key];
        }
    }

    return null;
};

const formatDate = date => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    });
};

function PickupCard({
    delivery,
    onViewDetails,
    onCancel
}) {
    const id = getValue(delivery, "id", "Id");
    const rawStatus = getValue(delivery, "status", "Status");
    const status = rawStatus != null ? String(rawStatus) : "Unknown";

    const productId = getValue(delivery, "productId", "ProductId");
    const collectorId = getValue(delivery, "collectorId", "CollectorId");
    const address = getValue(delivery, "pickupAddress", "PickupAddress");
    const createdAt = getValue(delivery, "createdAt", "CreatedAt");

    return (
        <div className="pickup-card">
            <div className="pickup-card-top">
                <div className="pickup-card-id">
                    <span>Pickup Request</span>
                    <h3>#{id}</h3>
                </div>

                <span className={`pickup-status ${status.toLowerCase()}`}>
                    {status}
                </span>
            </div>

            <div className="pickup-card-details">
                <div>
                    <Package size={17} />
                    <span>Product: {productId}</span>
                </div>

                <div>
                    <Truck size={17} />
                    <span>Collector: {collectorId ?? "Not assigned"}</span>
                </div>

                <div>
                    <MapPin size={17} />
                    <span>{address || "No address provided"}</span>
                </div>

                <div>
                    <CalendarDays size={17} />
                    <span>{formatDate(createdAt)}</span>
                </div>
            </div>

            <div className="pickup-card-footer">
                <button
                    className="pickup-view-btn"
                    onClick={() => onViewDetails(delivery)}
                >
                    <Eye size={16} />
                    Details
                </button>

                {status === "Requested" && (
                    <button
                        className="pickup-cancel-btn"
                        onClick={() => onCancel({ id, delivery })}
                    >
                        <X size={16} />
                        Cancel
                    </button>
                )}
            </div>
        </div>
    );
}

export default PickupCard;