import { X } from "lucide-react";

const getValue = (obj, ...keys) => {
    for (const key of keys) {
        if (obj?.[key] !== undefined && obj?.[key] !== null) {
            return obj[key];
        }
    }

    return null;
};

const formatDate = date => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    });
};

function PickupDetailsModal({ delivery, onClose }) {
    const schedules = getValue(
        delivery,
        "proposedSchedules",
        "ProposedSchedules"
    ) || [];

    const details = [
        ["Product ID", getValue(delivery, "productId", "ProductId")],
        ["Collector ID", getValue(delivery, "collectorId", "CollectorId") ?? "Not assigned"],
        ["Pickup Address", getValue(delivery, "pickupAddress", "PickupAddress")],
        ["Status", getValue(delivery, "status", "Status")],
        ["Notes", getValue(delivery, "notes", "Notes") || "No notes"],
        ["Created At", formatDate(getValue(delivery, "createdAt", "CreatedAt"))]
    ];

    return (
        <div className="pickup-modal-overlay">
            <div className="pickup-modal">
                <div className="pickup-modal-header">
                    <div>
                        <h2>Pickup Details</h2>
                        <p>
                            Request #{getValue(delivery, "id", "Id")}
                        </p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X />
                    </button>
                </div>

                <div className="pickup-details-body">
                    {details.map(([label, value]) => (
                        <div className="pickup-detail-row" key={label}>
                            <span>{label}</span>
                            <strong>{value ?? "Not available"}</strong>
                        </div>
                    ))}

                    <h3>Proposed Schedules</h3>

                    {schedules.length === 0 && (
                        <p>No proposed schedules available.</p>
                    )}

                    {schedules.map((schedule, index) => (
                        <div
                            className="pickup-detail-schedule"
                            key={getValue(schedule, "id", "Id") ?? index}
                        >
                            <strong>Schedule {index + 1}</strong>
                            <p>
                                Start: {formatDate(
                                    getValue(schedule, "startAt", "StartAt")
                                )}
                            </p>
                            <p>
                                End: {formatDate(
                                    getValue(schedule, "endAt", "EndAt")
                                )}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PickupDetailsModal;