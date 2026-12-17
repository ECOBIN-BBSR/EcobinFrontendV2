import {
    X,
    MapPin,
    CalendarDays,
    Package,
    Truck,
    User
} from "lucide-react";

const DeliveryBoyDetailsModal = ({
    delivery,
    onClose,
    onAccept,
    accepting,
    showAccept = true
}) => {
    if (!delivery) return null;

    const id = delivery.id ?? delivery.Id;

    const pickupAddress =
        delivery.pickupAddress ?? delivery.PickupAddress;

    const destinationAddress =
        delivery.destinationAddress ?? delivery.DestinationAddress;

    const productId =
        delivery.productId ?? delivery.ProductId;

    const sellerId =
        delivery.sellerId ?? delivery.SellerId;

    const collectorId =
        delivery.collectorId ?? delivery.CollectorId;

    const notes = delivery.notes ?? delivery.Notes;

    const schedule =
        delivery.selectedSchedule ?? delivery.SelectedSchedule;

    const startAt = schedule?.startAt ?? schedule?.StartAt;
    const endAt = schedule?.endAt ?? schedule?.EndAt;

    const formatDateTime = (value) => {
        if (!value) return "Not specified";

        return new Date(value).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    return (
        <div className="pickup-modal-overlay" onClick={onClose}>
            <div
                className="pickup-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="pickup-modal-header">
                    <div>
                        <h2>Delivery Details</h2>
                        <p>Delivery #{id}</p>
                    </div>

                    <button
                        className="pickup-close-btn"
                        onClick={onClose}
                        disabled={accepting}
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="pickup-details-body">
                    <div className="pickup-detail-row">
                        <Package size={18} />
                        <div>
                            <strong>Product ID</strong>
                            <p>{productId || "Not available"}</p>
                        </div>
                    </div>

                    <div className="pickup-detail-row">
                        <MapPin size={18} />
                        <div>
                            <strong>Pickup Address</strong>
                            <p>{pickupAddress || "Not available"}</p>
                        </div>
                    </div>

                    <div className="pickup-detail-row">
                        <MapPin size={18} />
                        <div>
                            <strong>Destination Address</strong>
                            <p>{destinationAddress || "Not available"}</p>
                        </div>
                    </div>

                    <div className="pickup-detail-row">
                        <CalendarDays size={18} />
                        <div>
                            <strong>Collection Schedule</strong>
                            <p>Start: {formatDateTime(startAt)}</p>
                            <p>End: {formatDateTime(endAt)}</p>
                        </div>
                    </div>

                    <div className="pickup-detail-row">
                        <User size={18} />
                        <div>
                            <strong>Seller ID</strong>
                            <p>{sellerId || "Not available"}</p>
                        </div>
                    </div>

                    <div className="pickup-detail-row">
                        <User size={18} />
                        <div>
                            <strong>Collector ID</strong>
                            <p>{collectorId || "Not available"}</p>
                        </div>
                    </div>

                    {notes && (
                        <div className="pickup-detail-row">
                            <Truck size={18} />
                            <div>
                                <strong>Additional Notes</strong>
                                <p>{notes}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="pickup-modal-actions">
                    <button
                        className="pickup-secondary-btn"
                        onClick={onClose}
                        disabled={accepting}
                    >
                        Close
                    </button>

                    {showAccept && (
                        <button
                            className="pickup-primary-btn"
                            onClick={() => onAccept(id)}
                            disabled={accepting}
                        >
                            <Truck size={16} />
                            {accepting ? "Accepting..." : "Accept Delivery"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DeliveryBoyDetailsModal;
