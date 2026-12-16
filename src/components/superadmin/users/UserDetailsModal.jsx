import {
    X,
    User,
    Mail,
    Phone,
    MapPin,
    Shield,
    CalendarDays
} from "lucide-react";

function Detail({ icon: Icon, label, value }) {
    return (
        <div className="user-modal-detail">
            <div className="user-modal-detail-icon">
                <Icon size={17} />
            </div>

            <div>
                <span>{label}</span>
                <strong>{value || "Not available"}</strong>
            </div>
        </div>
    );
}

function UserDetailsModal({ user, onClose }) {
    if (!user) return null;

    const getStatus = (value) => {
        const status = String(value ?? "").toLowerCase();

        if (status === "1" || status === "pending") return "Pending";
        if (status === "2" || status === "active") return "Active";
        if (status === "3" || status === "rejected") return "Rejected";
        if (status === "4" || status === "suspended") return "Suspended";

        return "Unknown";
    };

    const getAccountType = (value) => {
        const type = String(value ?? "").toLowerCase();

        if (type === "1" || type === "seller") return "Seller";
        if (type === "2" || type === "collector") return "Collector";
        if (type === "3" || type === "superadmin") return "Super Admin";

        return "Unknown";
    };

    return (
        <div className="user-modal-overlay" onClick={onClose}>
            <div
                className="user-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="user-modal-header">
                    <div>
                        <h2>User Details</h2>
                        <p>Complete account information</p>
                    </div>

                    <button onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="user-modal-profile">
                    <div className="user-modal-avatar">
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div>
                        <h3>{user.name}</h3>
                        <span>{getAccountType(user.accountType)}</span>
                    </div>
                </div>

                <div className="user-modal-details">
                    <Detail
                        icon={User}
                        label="User ID"
                        value={user.id}
                    />

                    <Detail
                        icon={Mail}
                        label="Email Address"
                        value={user.email}
                    />

                    <Detail
                        icon={Phone}
                        label="Phone Number"
                        value={user.phone}
                    />

                    <Detail
                        icon={MapPin}
                        label="Address"
                        value={user.address}
                    />

                    <Detail
                        icon={Shield}
                        label="Account Status"
                        value={getStatus(user.userStatus)}
                    />

                    <Detail
                        icon={CalendarDays}
                        label="Created At"
                        value={
                            user.createdAt
                                ? new Date(user.createdAt).toLocaleDateString()
                                : "Not available"
                        }
                    />
                </div>

                <div className="user-modal-footer">
                    <button onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UserDetailsModal;