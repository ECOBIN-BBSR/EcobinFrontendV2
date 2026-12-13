import { useState } from "react";
import { X, CalendarDays } from "lucide-react";

function AcceptPickupModal({
    delivery,
    loading,
    error,
    onClose,
    onSubmit
}) {
    const [selectedScheduleId, setSelectedScheduleId] = useState("");

    const schedules =
        delivery.scheduleOptions ??
        delivery.ScheduleOptions ??
        [];

    const handleSubmit = e => {
        e.preventDefault();

        if (!selectedScheduleId) {
            return;
        }

        onSubmit(selectedScheduleId);
    };

    const formatDateTime = value => {
        if (!value) return "Not available";

        return new Date(value).toLocaleString();
    };

    return (
        <div className="pickup-modal-overlay">

            <div className="pickup-modal pickup-small-modal">

                <div className="pickup-modal-header">
                    <div>
                        <h2>Accept Delivery</h2>
                        <p>Select a suitable pickup schedule.</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X size={21} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="pickup-details-body">

                        <div className="pickup-detail-row">
                            <span>Delivery ID</span>
                            <strong>
                                #{delivery.id ?? delivery.Id}
                            </strong>
                        </div>

                        <div className="pickup-detail-row">
                            <span>Pickup Address</span>
                            <strong>
                                {delivery.pickupAddress ??
                                    delivery.PickupAddress}
                            </strong>
                        </div>

                        <h3>Available Schedules</h3>

                        {schedules.length === 0 && (
                            <p>No schedule options are available.</p>
                        )}

                        {schedules.map(schedule => {
                            const scheduleId =
                                schedule.id ?? schedule.Id;

                            const startAt =
                                schedule.startAt ?? schedule.StartAt;

                            const endAt =
                                schedule.endAt ?? schedule.EndAt;

                            return (
                                <label
                                    className="pickup-detail-schedule"
                                    key={scheduleId}
                                    style={{
                                        display: "flex",
                                        gap: "10px",
                                        cursor: "pointer",
                                        marginBottom: "10px"
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="schedule"
                                        value={scheduleId}
                                        checked={
                                            String(selectedScheduleId) ===
                                            String(scheduleId)
                                        }
                                        onChange={e =>
                                            setSelectedScheduleId(e.target.value)
                                        }
                                    />

                                    <div>
                                        <strong>
                                            <CalendarDays
                                                size={14}
                                                style={{
                                                    display: "inline",
                                                    marginRight: "5px"
                                                }}
                                            />
                                            Schedule
                                        </strong>

                                        <p>
                                            Start: {formatDateTime(startAt)}
                                        </p>

                                        <p>
                                            End: {formatDateTime(endAt)}
                                        </p>
                                    </div>
                                </label>
                            );
                        })}

                    </div>

                    {error && (
                        <p className="pickup-error-text">{error}</p>
                    )}

                    <div className="pickup-modal-actions">

                        <button
                            type="button"
                            className="pickup-secondary-btn"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="pickup-primary-btn"
                            disabled={
                                loading ||
                                !selectedScheduleId ||
                                schedules.length === 0
                            }
                        >
                            {loading ? "Accepting..." : "Confirm Acceptance"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AcceptPickupModal;