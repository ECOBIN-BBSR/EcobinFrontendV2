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

    const notes = delivery.notes ?? delivery.Notes;

    const schedule =
        delivery.selectedSchedule ?? delivery.SelectedSchedule;

    const startAt = schedule?.startAt ?? schedule?.StartAt;
    const endAt = schedule?.endAt ?? schedule?.EndAt;

    // Enriched product, seller and collector details
    const product = delivery.product;
    const seller = delivery.seller;
    const collector = delivery.collector;

    const productName =
        product?.name ?? product?.Name ?? "Product not available";

    const productBrand = product?.brand ?? product?.Brand;
    const productModel = product?.model ?? product?.Model;

    const productCategory =
        product?.categoryName ?? product?.CategoryName;

    const productCondition =
        product?.condition ?? product?.Condition;

    const sellerName =
        seller?.name ?? seller?.Name ?? "Seller not available";

    const sellerEmail =
        seller?.email ?? seller?.Email;

    const sellerPhone =
        seller?.phone ?? seller?.Phone;

    const collectorName =
        collector?.name ?? collector?.Name ?? "Not assigned";

    const collectorEmail =
        collector?.email ?? collector?.Email;

    const collectorPhone =
        collector?.phone ?? collector?.Phone;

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

                    {/* Product Details */}
                    <div className="pickup-detail-row">
                        <Package size={18} />
                        <div>
                            <strong>Product</strong>
                            <p>{productName}</p>

                            {productBrand && (
                                <p>Brand: {productBrand}</p>
                            )}

                            {productModel && (
                                <p>Model: {productModel}</p>
                            )}

                            {productCategory && (
                                <p>Category: {productCategory}</p>
                            )}

                            {productCondition && (
                                <p>Condition: {productCondition}</p>
                            )}
                        </div>
                    </div>

                    {/* Pickup Address */}
                    <div className="pickup-detail-row">
                        <MapPin size={18} />
                        <div>
                            <strong>Pickup Address</strong>
                            <p>{pickupAddress || "Not available"}</p>
                        </div>
                    </div>

                    {/* Destination Address */}
                    <div className="pickup-detail-row">
                        <MapPin size={18} />
                        <div>
                            <strong>Destination Address</strong>
                            <p>{destinationAddress || "Not available"}</p>
                        </div>
                    </div>

                    {/* Collection Schedule */}
                    <div className="pickup-detail-row">
                        <CalendarDays size={18} />
                        <div>
                            <strong>Collection Schedule</strong>
                            <p>Start: {formatDateTime(startAt)}</p>
                            <p>End: {formatDateTime(endAt)}</p>
                        </div>
                    </div>

                    {/* Seller Details */}
                    <div className="pickup-detail-row">
                        <User size={18} />
                        <div>
                            <strong>Seller Details</strong>
                            <p>{sellerName}</p>

                            {sellerEmail && (
                                <p>Email: {sellerEmail}</p>
                            )}

                            {sellerPhone && (
                                <p>Phone: {sellerPhone}</p>
                            )}
                        </div>
                    </div>

                    {/* Collector Details */}
                    <div className="pickup-detail-row">
                        <User size={18} />
                        <div>
                            <strong>Collector Details</strong>
                            <p>{collectorName}</p>

                            {collectorEmail && (
                                <p>Email: {collectorEmail}</p>
                            )}

                            {collectorPhone && (
                                <p>Phone: {collectorPhone}</p>
                            )}
                        </div>
                    </div>

                    {/* Additional Notes */}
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