import { X } from "lucide-react";

function DeliveryReasonModal({
    title,
    description,
    reason,
    onReasonChange,
    onClose,
    onSubmit,
    loading,
    error
}) {
    const handleSubmit = e => {
        e.preventDefault();

        if (!reason.trim()) {
            return;
        }

        onSubmit();
    };

    return (
        <div className="pickup-modal-overlay">

            <div className="pickup-modal pickup-small-modal">

                <div className="pickup-modal-header">
                    <div>
                        <h2>{title}</h2>
                        <p>{description}</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X size={21} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="pickup-form-group">
                        <label>Reason *</label>

                        <textarea
                            rows={4}
                            value={reason}
                            onChange={e => onReasonChange(e.target.value)}
                            placeholder="Enter the reason..."
                            required
                        />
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
                            className="pickup-cancel-btn"
                            disabled={loading || !reason.trim()}
                        >
                            {loading ? "Submitting..." : "Confirm"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default DeliveryReasonModal;