
import {
    X,
    MapPin,
    CalendarDays,
    Clock,
    User,
    Mail,
    Phone,
    Truck,
    Package
} from "lucide-react";

const getValue = (obj, ...keys) => {
    for (const key of keys) {
        if (obj?.[key] !== undefined && obj?.[key] !== null) {
            return obj[key];
        }
    }

    return null;
};

function Detail({ label, value }) {
    return (
        <div className="pickup-detail-row">
            <span>{label}</span>
            <strong>{value ?? "Not available"}</strong>
        </div>
    );
}

function formatDateTime(value) {
    if (!value) return "Not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Not available";
    }

    return date.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    });
}

function PickupDetailsModal({ delivery, onClose }) {
    const id = getValue(delivery, "id", "Id");
    const status = getValue(delivery, "status", "Status");

    // Already enriched in SellerPickups.jsx
    const collector = getValue(delivery, "collector", "Collector");

    const schedules =
        getValue(
            delivery,
            "proposedSchedules",
            "ProposedSchedules",
            "scheduleOptions",
            "ScheduleOptions"
        ) || [];

    const histories =
        getValue(
            delivery,
            "statusHistories",
            "StatusHistories"
        ) || [];

    return (
        <div className="pickup-modal-overlay">
            <div className="pickup-modal">

                {/* Header */}
                <div className="pickup-modal-header">
                    <div>
                        <h2>Pickup Details</h2>
                        <p>Request #{id}</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X size={21} />
                    </button>
                </div>

                <div className="pickup-details-body">

                    {/* Collector Information */}
                    <h3>
                        <Truck
                            size={17}
                            style={{
                                display: "inline",
                                marginRight: 7
                            }}
                        />
                        Collector Information
                    </h3>

                    {collector ? (
                        <>
                            <Detail
                                label="Collector ID"
                                value={getValue(collector, "id", "Id")}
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
                                    {getValue(collector, "name", "Name") ?? "Not available"}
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
                                    {getValue(collector, "email", "Email") ?? "Not available"}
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
                                    {getValue(collector, "phone", "Phone") ?? "Not available"}
                                </strong>
                            </div>

                            <div className="pickup-detail-row">
                                <span>Address</span>
                                <strong>
                                    <MapPin
                                        size={15}
                                        style={{
                                            display: "inline",
                                            marginRight: 6
                                        }}
                                    />
                                    {getValue(collector, "address", "Address") ?? "Not available"}
                                </strong>
                            </div>
                        </>
                    ) : (
                        <p>
                            {getValue(delivery, "collectorId", "CollectorId")
                                ? "Collector information unavailable."
                                : "No collector assigned yet."}
                        </p>
                    )}

                    {/* Delivery Information */}
                    <h3>
                        <Package
                            size={17}
                            style={{
                                display: "inline",
                                marginRight: 7
                            }}
                        />
                        Delivery Information
                    </h3>

                    <Detail
                        label="Delivery ID"
                        value={id}
                    />

                    <Detail
                        label="Product ID"
                        value={getValue(delivery, "productId", "ProductId")}
                    />

                    <Detail
                        label="Collector ID"
                        value={getValue(delivery, "collectorId", "CollectorId")}
                    />

                    <Detail
                        label="Status"
                        value={status}
                    />

                    <Detail
                        label="Pickup Address"
                        value={getValue(delivery, "pickupAddress", "PickupAddress")}
                    />

                    <Detail
                        label="Notes"
                        value={getValue(delivery, "notes", "Notes") || "No notes"}
                    />

                    <Detail
                        label="Selected Schedule ID"
                        value={getValue(
                            delivery,
                            "selectedScheduleId",
                            "SelectedScheduleId"
                        )}
                    />

                    <Detail
                        label="Created At"
                        value={formatDateTime(
                            getValue(delivery, "createdAt", "CreatedAt")
                        )}
                    />

                    <Detail
                        label="Updated At"
                        value={formatDateTime(
                            getValue(delivery, "updatedAt", "UpdatedAt")
                        )}
                    />

                    {/* Proposed Schedules */}
                    <h3>
                        <CalendarDays
                            size={17}
                            style={{
                                display: "inline",
                                marginRight: 7
                            }}
                        />
                        Proposed Schedules
                    </h3>

                    {schedules.length === 0 && (
                        <p>No proposed schedules available.</p>
                    )}

                    {schedules.map((schedule, index) => {
                        const scheduleId = getValue(schedule, "id", "Id");

                        return (
                            <div
                                className="pickup-detail-schedule"
                                key={scheduleId ?? index}
                            >
                                <strong>
                                    Schedule {scheduleId ? `#${scheduleId}` : index + 1}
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
                                        getValue(schedule, "startAt", "StartAt")
                                    )}
                                </p>

                                <p>
                                    End: {formatDateTime(
                                        getValue(schedule, "endAt", "EndAt")
                                    )}
                                </p>

                                <p>
                                    Created by: {
                                        getValue(
                                            schedule,
                                            "createdByUserId",
                                            "CreatedByUserId"
                                        ) ?? "Not available"
                                    }
                                </p>
                            </div>
                        );
                    })}

                    {/* Status History */}
                    <h3>Status History</h3>

                    {histories.length === 0 && (
                        <p>No status history available.</p>
                    )}

                    {histories.map((history, index) => (
                        <div
                            className="pickup-detail-schedule"
                            key={`${getValue(history, "changedAt", "ChangedAt")}-${index}`}
                        >
                            <strong>
                                {getValue(history, "previousStatus", "PreviousStatus") || "Initial"}
                                {" → "}
                                {getValue(history, "newStatus", "NewStatus")}
                            </strong>

                            <p>
                                Changed by: {
                                    getValue(
                                        history,
                                        "changedByUserId",
                                        "ChangedByUserId"
                                    ) ?? "Not available"
                                }
                            </p>

                            <p>
                                {formatDateTime(
                                    getValue(history, "changedAt", "ChangedAt")
                                )}
                            </p>

                            {getValue(history, "remarks", "Remarks") && (
                                <p>
                                    Remarks: {getValue(history, "remarks", "Remarks")}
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

export default PickupDetailsModal;
