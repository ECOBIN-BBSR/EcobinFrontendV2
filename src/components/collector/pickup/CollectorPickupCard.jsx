import {
    MapPin,
    Package,
    CalendarDays,
    Eye,
    CheckCircle,
    XCircle,
    Truck,
    ClipboardCheck
} from "lucide-react";

function CollectorPickupCard({
    delivery,
    onAccept,
    onStartPickup,
    onComplete,
    onCancel,
    onFail,
    onViewDetails
}) {
    const id = delivery.id ?? delivery.Id;
    const productId = delivery.productId ?? delivery.ProductId;
    const address = delivery.pickupAddress ?? delivery.PickupAddress;
    const status = delivery.status ?? delivery.Status;
    const createdAt = delivery.createdAt ?? delivery.CreatedAt;

    const formatDate = value => {
        if (!value) return "Not available";

        return new Date(value).toLocaleDateString();
    };

    return (
        <div className="pickup-card">

            <div className="pickup-card-top">

                <div className="pickup-card-id">
                    <span>Delivery ID</span>
                    <h3>#{id}</h3>
                </div>

                <span className={`pickup-status ${String(status).toLowerCase()}`}>
                    {status}
                </span>

            </div>

            <div className="pickup-card-details">

                <div>
                    <Package size={17} />
                    <span>
                        Product ID: {productId}
                    </span>
                </div>

                <div>
                    <MapPin size={17} />
                    <span>{address || "No pickup address available"}</span>
                </div>

                <div>
                    <CalendarDays size={17} />
                    <span>
                        Requested: {formatDate(createdAt)}
                    </span>
                </div>

            </div>

            <div className="pickup-card-footer">

                {status === "Requested" && (
                    <>
                        <button
                            type="button"
                            className="pickup-primary-btn"
                            onClick={() => onAccept(delivery)}
                        >
                            <CheckCircle size={15} />
                            Accept
                        </button>

                        <button
                            type="button"
                            className="pickup-cancel-btn"
                            onClick={() => onCancel(delivery)}
                        >
                            <XCircle size={15} />
                            Cancel
                        </button>
                    </>
                )}

                {status === "Accepted" && (
                    <>
                        <button
                            type="button"
                            className="pickup-primary-btn"
                            onClick={() => onStartPickup(delivery)}
                        >
                            <Truck size={15} />
                            Start Pickup
                        </button>

                        <button
                            type="button"
                            className="pickup-cancel-btn"
                            onClick={() => onCancel(delivery)}
                        >
                            <XCircle size={15} />
                            Cancel
                        </button>
                    </>
                )}

                {status === "Pickup" && (
                    <>
                        <button
                            type="button"
                            className="pickup-primary-btn"
                            onClick={() => onComplete(delivery)}
                        >
                            <ClipboardCheck size={15} />
                            Complete
                        </button>

                        <button
                            type="button"
                            className="pickup-cancel-btn"
                            onClick={() => onFail(delivery)}
                        >
                            <XCircle size={15} />
                            Mark Failed
                        </button>
                    </>
                )}

                <button
                    type="button"
                    className="pickup-view-btn"
                    onClick={() => onViewDetails(delivery)}
                >
                    <Eye size={15} />
                    Details
                </button>

            </div>

        </div>
    );
}

export default CollectorPickupCard;