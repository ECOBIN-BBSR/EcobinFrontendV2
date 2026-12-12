import { X } from "lucide-react";

function CancelPickupModal({
    cancelTarget,
    cancelReason,
    setCancelReason,
    submitting,
    onClose,
    onConfirm
}) {
    return (
        <div className="pickup-modal-overlay">
            <div className="pickup-modal pickup-small-modal">
                <div className="pickup-modal-header">
                    <div>
                        <h2>Cancel Pickup</h2>
                        <p>Request #{cancelTarget.id}</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X />
                    </button>
                </div>

                <div className="pickup-form-group">
                    <label>Cancellation Reason *</label>
                    <textarea
                        rows="4"
                        value={cancelReason}
                        onChange={e => setCancelReason(e.target.value)}
                        placeholder="Why are you cancelling this pickup?"
                    />
                </div>

                <div className="pickup-modal-actions">
                    <button
                        type="button"
                        className="pickup-secondary-btn"
                        onClick={onClose}
                    >
                        Go Back
                    </button>

                    <button
                        type="button"
                        className="pickup-cancel-btn"
                        disabled={submitting || !cancelReason.trim()}
                        onClick={onConfirm}
                    >
                        {submitting ? "Cancelling..." : "Confirm Cancellation"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CancelPickupModal;