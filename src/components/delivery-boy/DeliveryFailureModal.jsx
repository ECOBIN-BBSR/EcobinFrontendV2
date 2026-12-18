
import { useState } from "react";
import { X, AlertTriangle } from "lucide-react";

const DeliveryFailureModal = ({
    delivery,
    onClose,
    onSubmit,
    loading
}) => {
    const [reason, setReason] = useState("");

    if (!delivery) return null;

    const deliveryId = delivery.id ?? delivery.Id;

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedReason = reason.trim();

        if (!trimmedReason) return;

        onSubmit(trimmedReason);
    };

    return (
        <div className="pickup-modal-overlay" onClick={loading ? undefined : onClose}>
            <div
                className="pickup-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="pickup-modal-header">
                    <div>
                        <h2>Report Delivery Failure</h2>
                        <p>Delivery #{deliveryId}</p>
                    </div>

                    <button
                        className="pickup-close-btn"
                        onClick={onClose}
                        disabled={loading}
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="pickup-details-body">
                        <div className="pickup-message error">
                            <AlertTriangle size={18} />
                            <span>
                                Please explain why this delivery cannot be completed.
                            </span>
                        </div>

                        <div className="pickup-form-group">
                            <label htmlFor="delivery-failure-reason">
                                Failure Reason
                            </label>

                            <textarea
                                id="delivery-failure-reason"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="Enter the reason for failure..."
                                rows={4}
                                maxLength={500}
                                required
                                disabled={loading}
                            />

                            <small>{reason.length}/500 characters</small>
                        </div>
                    </div>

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
                            className="pickup-cancel-btn"
                            disabled={loading || !reason.trim()}
                        >
                            {loading ? "Submitting..." : "Report Failure"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DeliveryFailureModal;
