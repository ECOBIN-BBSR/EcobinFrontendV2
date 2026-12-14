
import {
    MapPin,
    CalendarDays,
    Eye,
    CheckCircle,
    XCircle,
    Truck,
    ClipboardCheck,
    UserRound,
    Mail,
    Phone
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
    const status = delivery.status ?? delivery.Status;
    const createdAt = delivery.createdAt ?? delivery.CreatedAt;

    const seller = delivery.seller ?? delivery.Seller;

    const sellerName = seller?.name ?? seller?.Name;
    const sellerEmail = seller?.email ?? seller?.Email;
    const sellerPhone = seller?.phone ?? seller?.Phone;
    const sellerAddress = seller?.address ?? seller?.Address;

    const formatDate = value => {
        if (!value) return "Not available";

        return new Date(value).toLocaleString([], {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit"
        });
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

            {/* Seller details */}
            <div className="pickup-card-details">

                <div>
                    <UserRound size={17} />
                    <span>{sellerName || "Name unavailable"}</span>
                </div>

                <div>
                    <Mail size={17} />
                    <span>{sellerEmail || "Email unavailable"}</span>
                </div>

                <div>
                    <Phone size={17} />
                    <span>{sellerPhone || "Phone unavailable"}</span>
                </div>

                <div>
                    <MapPin size={17} />
                    <span>{sellerAddress || "Address unavailable"}</span>
                </div>

                <div>
                    <CalendarDays size={17} />
                    <span>Requested: {formatDate(createdAt)}</span>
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
