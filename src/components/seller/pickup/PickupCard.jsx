
import {
    Package,
    Truck,
    MapPin,
    CalendarDays,
    Eye,
    X,
    Mail,
    Phone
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

function PickupCard({ delivery, onViewDetails, onCancel }) {

    const id = getValue(delivery, "id", "Id");

    const rawStatus = getValue(delivery, "status", "Status");

    // Numeric backend enums need to be mapped using your actual C# enum values.
    const status = typeof rawStatus === "string"
        ? rawStatus
        : rawStatus != null
            ? `Status ${rawStatus}`
            : "Unknown";

    const statusClass = status.toLowerCase().replace(/\s+/g, "-");

    const product = delivery.product;
    const collector = delivery.collector;

    const address = getValue(
        delivery,
        "pickupAddress",
        "PickupAddress"
    );

    const createdAt = getValue(
        delivery,
        "createdAt",
        "CreatedAt"
    );

    const isRequested = rawStatus === "Requested";

    return (
        <div className="pickup-card">

            {/* Header with Product Information */}
            <div className="pickup-card-top">
                <div className="pickup-card-id">
                    <span>Pickup Request #{id}</span>
                    <h3>
                        {product?.name || "Product information unavailable"}
                    </h3>
                </div>

                <span className={`pickup-status ${statusClass}`}>
                    {status}
                </span>
            </div>
            
            {/* Pickup Details */}
            <div className="pickup-card-details">

                <div>
                    <Truck size={17} />
                    <span>
                        {collector?.name || "Collector not available"}
                    </span>
                </div>

                {collector?.email && (
                    <div>
                        <Mail size={17} />
                        <span>{collector.email}</span>
                    </div>
                )}

                {collector?.phone && (
                    <div>
                        <Phone size={17} />
                        <span>{collector.phone}</span>
                    </div>
                )}

                <div>
                    <MapPin size={17} />
                    <span>{address || "No address provided"}</span>
                </div>

                <div>
                    <CalendarDays size={17} />
                    <span>{formatDate(createdAt)}</span>
                </div>

            </div>

            {/* Footer */}
            <div className="pickup-card-footer">

                <button
                    className="pickup-view-btn"
                    onClick={() => onViewDetails(delivery)}
                    type="button"
                >
                    <Eye size={16} />
                    Details
                </button>

                {isRequested && (
                    <button
                        className="pickup-cancel-btn"
                        onClick={() => onCancel({ id, delivery })}
                        type="button"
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
