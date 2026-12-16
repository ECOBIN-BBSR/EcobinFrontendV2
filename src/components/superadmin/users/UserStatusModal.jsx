
import { useState } from "react";
import { X, ShieldCheck, Loader2 } from "lucide-react";

const STATUSES = [
    { label: "Pending", value: 1 },
    { label: "Active", value: 2 },
    { label: "Rejected", value: 3 },
    { label: "Suspended", value: 4 }
];

// Converts API status into numeric enum value
const getStatusValue = (value) => {
    const statusMap = {
        pending: 1,
        active: 2,
        rejected: 3,
        suspended: 4
    };

    if (typeof value === "number") return value;

    const normalized = String(value ?? "").toLowerCase();

    return statusMap[normalized] ?? (Number(normalized) || 1);
};

function UserStatusModal({
    user,
    onClose,
    onSave,
    saving
}) {
    const [status, setStatus] = useState(
        () => getStatusValue(user?.userStatus)
    );

    if (!user) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(status);
    };

    return (
        <div className="user-modal-overlay" onClick={onClose}>
            <div
                className="user-modal user-status-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="user-modal-header">
                    <div>
                        <h2>Update User Status</h2>
                        <p>Change account approval or access status.</p>
                    </div>

                    <button onClick={onClose} disabled={saving}>
                        <X size={20} />
                    </button>
                </div>

                <div className="user-status-user">
                    <div className="user-modal-avatar">
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div>
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <label className="user-status-label">
                        Select Account Status
                    </label>

                    <div className="user-status-options">
                        {STATUSES.map((item) => (
                            <label
                                key={item.value}
                                className={`user-status-option ${
                                    status === item.value ? "selected" : ""
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="userStatus"
                                    value={item.value}
                                    checked={status === item.value}
                                    onChange={() => setStatus(item.value)}
                                />

                                <span>{item.label}</span>
                            </label>
                        ))}
                    </div>

                    <div className="user-modal-footer">
                        <button
                            type="button"
                            className="user-cancel-btn"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="user-save-btn"
                            disabled={
                                saving ||
                                status === getStatusValue(user.userStatus)
                            }
                        >
                            {saving ? (
                                <>
                                    <Loader2 size={16} className="users-spin" />
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <ShieldCheck size={16} />
                                    Update Status
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default UserStatusModal;
