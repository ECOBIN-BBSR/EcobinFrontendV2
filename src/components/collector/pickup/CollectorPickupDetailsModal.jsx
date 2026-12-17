import {
    X,
    MapPin,
    CalendarDays,
    Clock,
    User,
    Mail,
    Phone,
    Store,
    Truck,
    PackageCheck,
    Navigation
} from "lucide-react";

function Detail({ label, value }) {
    return (
        <div className="pickup-detail-row">
            <span>{label}</span>
            <strong>{value ?? "Not available"}</strong>
        </div>
    );
}

function CollectorPickupDetailsModal({ delivery, onClose }) {
    const id = delivery.id ?? delivery.Id;
    const status = delivery.status ?? delivery.Status;

    const seller = delivery.seller ?? delivery.Seller ?? null;

    const schedules =
        delivery.scheduleOptions ??
        delivery.ScheduleOptions ??
        [];

    const histories =
        delivery.statusHistories ??
        delivery.StatusHistories ??
        [];

    const selectedScheduleId =
        delivery.selectedScheduleId ??
        delivery.SelectedScheduleId;

    const selectedSchedule = schedules.find(
        schedule =>
            String(schedule.id ?? schedule.Id) ===
            String(selectedScheduleId)
    );

    const formatDateTime = value => {
        if (!value) return "Not available";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "Not available";
        }

        return date.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    return (
        <div className="pickup-modal-overlay">

            <div className="pickup-modal">

                {/* Header */}
                <div className="pickup-modal-header">
                    <div>
                        <h2>Delivery Details</h2>
                        <p>Delivery #{id}</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X size={21} />
                    </button>
                </div>

                <div className="pickup-details-body">

                    {/* Seller Information */}
                    <h3>
                        <Store
                            size={17}
                            style={{
                                display: "inline",
                                marginRight: 7
                            }}
                        />
                        Seller Information
                    </h3>

                    {seller ? (
                        <>
                            <Detail
                                label="Seller ID"
                                value={seller.id ?? seller.Id}
                            />

                            <div className="pickup-detail-row">
                                <span>Name</span>
                                <strong>
                                    <User
                                        size={15}
                                        style={{
                                            display: "inline",
                                            marginRight: 6
                                        }}
                                    />
                                    {seller.name ??
                                        seller.Name ??
                                        "Not available"}
                                </strong>
                            </div>

                            <div className="pickup-detail-row">
                                <span>Email</span>
                                <strong>
                                    <Mail
                                        size={15}
                                        style={{
                                            display: "inline",
                                            marginRight: 6
                                        }}
                                    />
                                    {seller.email ??
                                        seller.Email ??
                                        "Not available"}
                                </strong>
                            </div>

                            <div className="pickup-detail-row">
                                <span>Phone</span>
                                <strong>
                                    <Phone
                                        size={15}
                                        style={{
                                            display: "inline",
                                            marginRight: 6
                                        }}
                                    />
                                    {seller.phone ??
                                        seller.Phone ??
                                        "Not available"}
                                </strong>
                            </div>

                            <div className="pickup-detail-row">
                                <span>Seller Address</span>
                                <strong>
                                    <MapPin
                                        size={15}
                                        style={{
                                            display: "inline",
                                            marginRight: 6
                                        }}
                                    />
                                    {seller.address ??
                                        seller.Address ??
                                        "Not available"}
                                </strong>
                            </div>
                        </>
                    ) : (
                        <p>Seller information is unavailable.</p>
                    )}

                    {/* Delivery Information */}
                    <h3>Delivery Information</h3>

                    <Detail
                        label="Delivery ID"
                        value={id}
                    />

                    <Detail
                        label="Product ID"
                        value={delivery.productId ?? delivery.ProductId}
                    />

                    <Detail
                        label="Collector ID"
                        value={delivery.collectorId ?? delivery.CollectorId}
                    />

                    <Detail
                        label="Delivery Boy ID"
                        value={
                            delivery.deliveryBoyId ??
                            delivery.DeliveryBoyId ??
                            "Not assigned"
                        }
                    />

                    <Detail
                        label="Status"
                        value={status}
                    />

                    <Detail
                        label="Pickup Address"
                        value={
                            delivery.pickupAddress ??
                            delivery.PickupAddress
                        }
                    />

                    <Detail
                        label="Destination Address"
                        value={
                            delivery.destinationAddress ??
                            delivery.DestinationAddress
                        }
                    />

                    <Detail
                        label="Notes"
                        value={delivery.notes ?? delivery.Notes}
                    />

                    <Detail
                        label="Accepted Bid Amount"
                        value={
                            delivery.acceptedBidAmount ??
                            delivery.AcceptedBidAmount
                        }
                    />

                    <Detail
                        label="Selected Schedule ID"
                        value={selectedScheduleId}
                    />

                    {/* Delivery Timeline */}
                    <h3>
                        <Truck
                            size={17}
                            style={{
                                display: "inline",
                                marginRight: 7
                            }}
                        />
                        Delivery Timeline
                    </h3>

                    <Detail
                        label="Created At"
                        value={formatDateTime(
                            delivery.createdAt ?? delivery.CreatedAt
                        )}
                    />

                    <Detail
                        label="Delivery Boy Accepted At"
                        value={formatDateTime(
                            delivery.deliveryBoyAcceptedAt ??
                            delivery.DeliveryBoyAcceptedAt
                        )}
                    />

                    <Detail
                        label="Picked Up At"
                        value={formatDateTime(
                            delivery.pickedUpAt ??
                            delivery.PickedUpAt
                        )}
                    />

                    <Detail
                        label="In Transit At"
                        value={formatDateTime(
                            delivery.inTransitAt ??
                            delivery.InTransitAt
                        )}
                    />

                    <Detail
                        label="Delivered At"
                        value={formatDateTime(
                            delivery.deliveredAt ??
                            delivery.DeliveredAt
                        )}
                    />

                    <Detail
                        label="Updated At"
                        value={formatDateTime(
                            delivery.updatedAt ?? delivery.UpdatedAt
                        )}
                    />

                    {/* Selected Schedule */}
                    <h3>
                        <CalendarDays
                            size={17}
                            style={{
                                display: "inline",
                                marginRight: 7
                            }}
                        />
                        Selected Schedule
                    </h3>

                    {selectedSchedule ? (
                        <div className="pickup-detail-schedule">

                            <strong>
                                Schedule #{selectedScheduleId}
                            </strong>

                            <p>
                                <Clock
                                    size={13}
                                    style={{
                                        display: "inline",
                                        marginRight: 5
                                    }}
                                />
                                Start: {formatDateTime(
                                    selectedSchedule.startAt ??
                                    selectedSchedule.StartAt
                                )}
                            </p>

                            <p>
                                End: {formatDateTime(
                                    selectedSchedule.endAt ??
                                    selectedSchedule.EndAt
                                )}
                            </p>

                        </div>
                    ) : (
                        <p>No schedule has been selected yet.</p>
                    )}

                    {/* All Schedule Options */}
                    <h3>All Proposed Schedules</h3>

                    {schedules.length === 0 && (
                        <p>No schedule options available.</p>
                    )}

                    {schedules.map(schedule => {
                        const scheduleId = schedule.id ?? schedule.Id;

                        const startAt =
                            schedule.startAt ?? schedule.StartAt;

                        const endAt =
                            schedule.endAt ?? schedule.EndAt;

                        const isSelected =
                            String(scheduleId) ===
                            String(selectedScheduleId);

                        return (
                            <div
                                className="pickup-detail-schedule"
                                key={scheduleId}
                            >
                                <strong>
                                    Schedule #{scheduleId}
                                    {isSelected && " (Selected)"}
                                </strong>

                                <p>
                                    <Clock
                                        size={13}
                                        style={{
                                            display: "inline",
                                            marginRight: 5
                                        }}
                                    />
                                    Start: {formatDateTime(startAt)}
                                </p>

                                <p>
                                    End: {formatDateTime(endAt)}
                                </p>

                                <p>
                                    Created by: {
                                        schedule.createdByUserId ??
                                        schedule.CreatedByUserId ??
                                        "Not available"
                                    }
                                </p>
                            </div>
                        );
                    })}

                    {/* Status History */}
                    <h3>
                        <PackageCheck
                            size={17}
                            style={{
                                display: "inline",
                                marginRight: 7
                            }}
                        />
                        Status History
                    </h3>

                    {histories.length === 0 && (
                        <p>No status history available.</p>
                    )}

                    {histories.map((history, index) => (
                        <div
                            className="pickup-detail-schedule"
                            key={`${
                                history.changedAt ??
                                history.ChangedAt
                            }-${index}`}
                        >
                            <strong>
                                {history.previousStatus ??
                                    history.PreviousStatus ??
                                    "Initial"}
                                {" → "}
                                {history.newStatus ??
                                    history.NewStatus}
                            </strong>

                            <p>
                                Changed by: {
                                    history.changedByUserId ??
                                    history.ChangedByUserId ??
                                    "Not available"
                                }
                            </p>

                            <p>
                                {formatDateTime(
                                    history.changedAt ??
                                    history.ChangedAt
                                )}
                            </p>

                            {(history.remarks ?? history.Remarks) && (
                                <p>
                                    Remarks: {
                                        history.remarks ??
                                        history.Remarks
                                    }
                                </p>
                            )}
                        </div>
                    ))}

                </div>

                {/* Footer */}
                <div className="pickup-modal-actions">
                    <button
                        type="button"
                        className="pickup-secondary-btn"
                        onClick={onClose}
                    >
                        Close
                    </button>
                </div>

            </div>

        </div>
    );
}

export default CollectorPickupDetailsModal;
