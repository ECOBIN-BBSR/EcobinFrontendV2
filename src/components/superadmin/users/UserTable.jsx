
import { Users, User, Mail, Phone, MapPin } from "lucide-react";

function UserTable({ users, loading }) {
    const getAccountType = (value) => {
        const type = String(value ?? "").toLowerCase();

        if (type === "seller" || type === "1") return "Seller";
        if (type === "collector" || type === "2") return "Collector";
        if (type === "superadmin" || type === "3") return "Super-Admin";

        return "Unknown";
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
                        <th>Phone</th>
                        <th>Address</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => {
                        const type = getAccountType(user.accountType);

                        return (
                            <tr key={user.id}>
                                <td>
                                    <div className="users-user-info">
                                        <div className="users-avatar">
                                            {user.name?.charAt(0)?.toUpperCase() || "U"}
                                        </div>

                                        <div>
                                            <strong>{user.name || "Unknown"}</strong>
                                            <span>{user.email || "No email"}</span>
                                        </div>
                                    </div>
                                </td>

                                <td>
                                    <span className={`users-type ${type.toLowerCase()}`}>
                                        {type}
                                    </span>
                                </td>

                                <td>
                                    <div className="users-detail">
                                        <Phone size={14} />
                                        {user.phone || "—"}
                                    </div>
                                </td>

                                <td>
                                    <div className="users-detail">
                                        <MapPin size={14} />
                                        <span>{user.address || "—"}</span>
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
