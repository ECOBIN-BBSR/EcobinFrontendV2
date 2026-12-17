
import {
    MapPin,
    CalendarDays,
    Package,
    Truck,
    Eye
} from "lucide-react";

const AvailableDeliveryCard = ({
    delivery,
    onAccept,
    onViewDetails,
    accepting
}) => {
    const id = delivery.id ?? delivery.Id;

    const pickupAddress =
        delivery.pickupAddress ?? delivery.PickupAddress;

    const destinationAddress =
        delivery.destinationAddress ?? delivery.DestinationAddress;

    const productId =
        delivery.productId ?? delivery.ProductId;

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
        <div className="pickup-card">
            <div className="pickup-card-top">
                <div>
                    <h3>Delivery #{id}</h3>
                    <span className="pickup-status accepted">
                        Accepted
                    </span>
                </div>
            </div>

            <div className="pickup-card-details">
                <div className="pickup-detail-row">
                    <MapPin size={17} />
                    <div>
                        <strong>Pickup Address</strong>
                        <p>{pickupAddress || "Not available"}</p>
                    </div>
                </div>

                <div className="pickup-detail-row">
                    <MapPin size={17} />
                    <div>
                        <strong>Destination Address</strong>
                        <p>{destinationAddress || "Not available"}</p>
                    </div>
                </div>

                <div className="pickup-detail-row">
                    <CalendarDays size={17} />
                    <div>
                        <strong>Collection Schedule</strong>
                        <p>{formatDateTime(startAt)}</p>
                        <p>to {formatDateTime(endAt)}</p>
                    </div>
                </div>

                <div className="pickup-detail-row">
                    <Package size={17} />
                    <div>
                        <strong>Product ID</strong>
                        <p>{productId || "Not available"}</p>
                    </div>
                </div>
            </div>

            <div className="pickup-card-footer">
                <button
                    className="pickup-secondary-btn"
                    onClick={() => onViewDetails(delivery)}
                >
                    <Eye size={16} />
                    View Details
                </button>

                <button
                    className="pickup-primary-btn"
                    onClick={() => onAccept(id)}
                    disabled={accepting}
                >
                    <Truck size={16} />
                    {accepting ? "Accepting..." : "Accept Delivery"}
                </button>
            </div>
        </div>
    );
};

export default AvailableDeliveryCard;
