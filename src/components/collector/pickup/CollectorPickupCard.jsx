
import { useState } from "react";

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
    Phone,
    Settings2,
    X,
    Lock,
    LockOpen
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
    const [showActions, setShowActions] = useState(false);

    const id = delivery.id ?? delivery.Id;
    const status = delivery.status ?? delivery.Status;
    const createdAt = delivery.createdAt ?? delivery.CreatedAt;

    const seller = delivery.seller ?? delivery.Seller;

    // Product information
    const product = delivery.product ?? delivery.Product;

    const productName =
        product?.name ??
        product?.Name ??
        "Product information unavailable";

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

    const closeActions = () => setShowActions(false);

    const handleAction = callback => {
        closeActions();
        callback(delivery);
    };

    const actions = [
        {
            label: "Accept Delivery",
            icon: CheckCircle,
            className: "action-accept",
            callback: onAccept,
            enabled: status === "Requested"
        },
        {
            label: "Start Pickup",
            icon: Truck,
            className: "action-accept",
            callback: onStartPickup,
            enabled: status === "Accepted"
        },
        {
            label: "Complete Delivery",
            icon: ClipboardCheck,
            className: "action-accept",
            callback: onComplete,
            enabled: status === "Pickup"
        },
        {
            label: "Cancel Delivery",
            icon: XCircle,
            className: "action-danger",
            callback: onCancel,
            enabled: ["Requested", "Accepted"].includes(status)
        },
        {
            label: "Mark as Failed",
            icon: XCircle,
            className: "action-danger",
            callback: onFail,
            enabled: true
        }
    ];

    return (
        <div className="pickup-card">

            <div className="pickup-card-top">
                <div className="pickup-card-id">
                    <span>Pickup Request #{id}</span>
                    <h3>{productName}</h3>
                </div>

                <span
                    className={`pickup-status ${String(status).toLowerCase()}`}
                >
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

            {/* Card actions */}
            <div className="pickup-card-footer">

                <button
                    type="button"
                    className="pickup-view-btn"
                    onClick={() => onViewDetails(delivery)}
                >
                    <Eye size={15} />
                    Details
                </button>

                <button
                    type="button"
                    className="pickup-primary-btn"
                    onClick={() => setShowActions(true)}
                >
                    <Settings2 size={15} />
                    Actions
                </button>

            </div>

            {/* Actions modal */}
            {showActions && (
                <div
                    className="pickup-actions-overlay"
                    onClick={closeActions}
                >
                    <div
                        className="pickup-actions-modal"
                        onClick={event => event.stopPropagation()}
                    >

                        <div className="pickup-actions-header">
                            <div>
                                <h3>Delivery Actions</h3>
                                <p>Delivery #{id}</p>
                            </div>

                            <button
                                type="button"
                                onClick={closeActions}
                                className="pickup-modal-close"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="pickup-actions-status">
                            <span>Current Status</span>
                            <strong>{status}</strong>
                        </div>

                        <div className="pickup-actions-list">
                            {actions.map(action => {
                                const Icon = action.icon;
                                const StatusIcon = action.enabled
                                    ? LockOpen
                                    : Lock;

                                return (
                                    <button
                                        key={action.label}
                                        type="button"
                                        disabled={!action.enabled}
                                        className={`pickup-action-item ${
                                            action.className
                                        } ${!action.enabled ? "action-locked" : ""}`}
                                        onClick={() => {
                                            if (action.enabled) {
                                                handleAction(action.callback);
                                            }
                                        }}
                                    >
                                        <Icon size={19} />

                                        <span>{action.label}</span>

                                        <StatusIcon
                                            size={17}
                                            className={`action-lock-icon ${
                                                action.enabled
                                                    ? "unlocked"
                                                    : "locked"
                                            }`}
                                        />
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            className="pickup-actions-close-btn"
                            onClick={closeActions}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default CollectorPickupCard;
