import {
    MapPin,
    CalendarDays,
    Package,
    Truck,
    Eye,
    AlertTriangle
} from "lucide-react";

const MyDeliveryCard = ({
    delivery,
    onPickup,
    onStartTransportation,
    onFail,
    onViewDetails,
    loading
}) => {
    const id = delivery.id ?? delivery.Id;

    const status = delivery.status ?? delivery.Status;

    const pickupAddress =
        delivery.pickupAddress ?? delivery.PickupAddress;

    const destinationAddress =
        delivery.destinationAddress ?? delivery.DestinationAddress;

    const product = delivery.product;

    const productName = product?.name ?? product?.Name ?? "Product not available";
    const productBrand = product?.brand ?? product?.Brand;
    const productModel = product?.model ?? product?.Model;

    const schedule =
        delivery.selectedSchedule ?? delivery.SelectedSchedule;

    const startAt = schedule?.startAt ?? schedule?.StartAt;
    const endAt = schedule?.endAt ?? schedule?.EndAt;

    const statusLabels = {
        DeliveryAssigned: "Delivery Assigned",
        Pickup: "Picked Up",
        InTransit: "In Transit",
        Delivered: "Delivered",
        Failed: "Failed",
        Cancelled: "Cancelled"
    };

    const formatDateTime = (value) => {
        if (!value) return "Not specified";

        return new Date(value).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    const isActive = ["DeliveryAssigned", "Pickup", "InTransit"].includes(status);

    return (
        <div className="pickup-card">
            <div className="pickup-card-top">
                <div>
                    <h3>Delivery #{id}</h3>

                    <span className={`pickup-status ${String(status).toLowerCase()}`}>
                        {statusLabels[status] || status}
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
                        <strong>Product</strong>
                        <p>{productName}</p>

                        {productBrand && (
                            <p>Brand: {productBrand}</p>
                        )}

                        {productModel && (
                            <p>Model: {productModel}</p>
                        )}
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

                {status === "DeliveryAssigned" && (
                    <button
                        className="pickup-primary-btn"
                        onClick={() => onPickup(id)}
                        disabled={loading}
                    >
                        <Package size={16} />
                        Confirm Pickup
                    </button>
                )}

                {status === "Pickup" && (
                    <button
                        className="pickup-primary-btn"
                        onClick={() => onStartTransportation(id)}
                        disabled={loading}
                    >
                        <Truck size={16} />
                        Start Transportation
                    </button>
                )}

                {isActive && (
                    <button
                        className="pickup-cancel-btn"
                        onClick={() => onFail(delivery)}
                        disabled={loading}
                    >
                        <AlertTriangle size={16} />
                        Report Failure
                    </button>
                )}
            </div>
        </div>
    );
};

export default MyDeliveryCard;