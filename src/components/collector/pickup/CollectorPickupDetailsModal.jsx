import { X, MapPin, CalendarDays, Clock } from "lucide-react";

function Detail({ label, value }) {
    return (
        <div className="pickup-detail-row">
            <span>{label}</span>
            <strong>{value || "Not available"}</strong>
        </div>
    );
}

function CollectorPickupDetailsModal({ delivery, onClose }) {
    const id = delivery.id ?? delivery.Id;
    const status = delivery.status ?? delivery.Status;

    const schedules =
        delivery.scheduleOptions ??
        delivery.ScheduleOptions ??
        [];

    const histories =
        delivery.statusHistories ??
        delivery.StatusHistories ??
        [];

    const formatDateTime = value => {
        if (!value) return "Not available";

        return new Date(value).toLocaleString();
    };

    return (
        <div className="pickup-modal-overlay">

            <div className="pickup-modal">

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

                    <Detail
                        label="Delivery ID"
                        value={id}
                    />

                    <Detail
                        label="Product ID"
                        value={delivery.productId ?? delivery.ProductId}
                    />

                    <Detail
                        label="Seller ID"
                        value={delivery.sellerId ?? delivery.SellerId}
                    />

                    <Detail
                        label="Collector ID"
                        value={delivery.collectorId ?? delivery.CollectorId}
                    />

                    <Detail
                        label="Status"
                        value={status}
                    />

                    <Detail
                        label="Pickup Address"
                        value={delivery.pickupAddress ?? delivery.PickupAddress}
                    />

                    <Detail
                        label="Notes"
                        value={delivery.notes ?? delivery.Notes}
                    />

                    <Detail
                        label="Selected Schedule ID"
                        value={
                            delivery.selectedScheduleId ??
                            delivery.SelectedScheduleId
                        }
                    />

                    <Detail
                        label="Created At"
                        value={formatDateTime(
                            delivery.createdAt ?? delivery.CreatedAt
                        )}
                    />

                    <Detail
                        label="Updated At"
                        value={formatDateTime(
                            delivery.updatedAt ?? delivery.UpdatedAt
                        )}
                    />

                    <h3>
                        <CalendarDays
                            size={17}
                            style={{ display: "inline", marginRight: 7 }}
                        />
                        Schedule Options
                    </h3>

                    {schedules.length === 0 && (
                        <p>No schedule options available.</p>
                    )}

                    {schedules.map(schedule => {
                        const scheduleId = schedule.id ?? schedule.Id;
                        const startAt = schedule.startAt ?? schedule.StartAt;
                        const endAt = schedule.endAt ?? schedule.EndAt;

                        return (
                            <div
                                className="pickup-detail-schedule"
                                key={scheduleId}
                            >
                                <strong>Schedule #{scheduleId}</strong>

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

                    <h3>Status History</h3>

                    {histories.length === 0 && (
                        <p>No status history available.</p>
                    )}

                    {histories.map((history, index) => (
                        <div
                            className="pickup-detail-schedule"
                            key={`${history.changedAt ?? history.ChangedAt}-${index}`}
                        >
                            <strong>
                                {history.previousStatus ??
                                    history.PreviousStatus ??
                                    "Initial"}
                                {" → "}
                                {history.newStatus ?? history.NewStatus}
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
                                    history.changedAt ?? history.ChangedAt
                                )}
                            </p>

                            {(history.remarks ?? history.Remarks) && (
                                <p>
                                    Remarks: {
                                        history.remarks ?? history.Remarks
                                    }
                                </p>
                            )}
                        </div>
                    ))}

                </div>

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