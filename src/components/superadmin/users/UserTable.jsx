
import {
    Users,
    User,
    Phone,
    MapPin,
    Eye,
    Settings2
} from "lucide-react";

function UserTable({
    users,
    loading,
    onViewDetails,
    onUpdateStatus
}) {
    const getAccountType = (value) => {
        const type = String(value ?? "").toLowerCase();

        if (type === "seller" || type === "1") return "Seller";
        if (type === "collector" || type === "2") return "Collector";
        if (type === "superadmin" || type === "3") return "Super-Admin";

        return "Unknown";
    };

    const getStatus = (value) => {
        const statusMap = {
            pending: "Pending",
            accept: "Accept",
            reject: "Reject",
            suspend: "Suspend"
        };

        const normalized = String(value ?? "").toLowerCase();

        return statusMap[normalized] ??
            ({
                1: "Pending",
                2: "Accept",
                3: "Reject",
                4: "Suspend"
            }[normalized] || "Unknown");
    };

    if (loading) {
        return (
            <div className="users-message">
                <div className="users-spin">
                    <User size={25} />
                </div>
                <p>Loading users...</p>
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="users-message">
                <Users size={30} />
                <h3>No users found</h3>
                <p>Try changing your search or filter.</p>
            </div>
        );
    }

    return (
        <div className="users-table-wrapper">
            <table className="users-table">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Account Type</th>
                        <th>Status</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => {
                        const type = getAccountType(user.accountType);
                        const status = getStatus(user.userStatus);

                        return (
                            <tr key={user.id}>
                                {/* USER */}
                                <td>
                                    <div className="users-user-info">
                                        <div className={`users-avatar ${type.toLowerCase()}`}>
                                            {type === "Seller" ? "S" :
                                            type === "Collector" ? "C" :
                                            type === "Super-Admin" ? "A" : "U"}
                                        </div>
                                        <div>
                                            <strong>{user.name || "Unknown"}</strong>
                                            <span>{user.email || "No email"}</span>
                                        </div>
                                    </div>
                                </td>

                                {/* ACCOUNT TYPE */}
                                <td>
                                    <span className={`users-type ${type.toLowerCase()}`}>
                                        {type}
                                    </span>
                                </td>

                                {/* STATUS */}
                                <td>
                                    <span className={`users-status ${status.toLowerCase()}`}>
                                        {status}
                                    </span>
                                </td>

                                {/* PHONE */}
                                <td>
                                    <div className="users-detail">
                                        <Phone size={14} />
                                        {user.phone || "—"}
                                    </div>
                                </td>

                                {/* ADDRESS */}
                                <td>
                                    <div className="users-detail">
                                        <MapPin size={14} />
                                        <span>{user.address || "—"}</span>
                                    </div>
                                </td>

                                {/* ACTIONS */}
                                <td>
                                    <div className="users-actions">

                                        <button
                                            className="users-view-btn"
                                            onClick={() => onViewDetails(user)}
                                            title="View user details"
                                        >
                                            <Eye size={16} />
                                            Details
                                        </button>

                                        <button
                                            className="users-action-btn"
                                            onClick={() => onUpdateStatus(user)}
                                            title="Update user status"
                                        >
                                            <Settings2 size={16} />
                                            Actions
                                        </button>

                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default UserTable;
