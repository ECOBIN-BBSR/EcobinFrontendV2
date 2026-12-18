import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";

import {
    getAllUsers,
    updateUserStatus
} from "../../services/userServices";

import UserStats from "../../components/superadmin/users/UserStats";
import UserToolbar from "../../components/superadmin/users/UserToolbar";
import UserTable from "../../components/superadmin/users/UserTable";
import UserDetailsModal from "../../components/superadmin/users/UserDetailsModal";
import UserStatusModal from "../../components/superadmin/users/UserStatusModal";

import "../../Styles/superadmin/superadmin-users.css";

function UsersPage() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [selectedUser, setSelectedUser] = useState(null);
    const [activeModal, setActiveModal] = useState(null);
    const [statusFilter, setStatusFilter] = useState("All");

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await getAllUsers();

            const userList = Array.isArray(response)
                ? response
                : response?.users ?? response?.data ?? [];

            setUsers(Array.isArray(userList) ? userList : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load users. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // Open user details
    const handleViewDetails = (user) => {
        setSelectedUser(user);
        setActiveModal("details");
    };

    // Open status update modal
    const handleUpdateStatus = (user) => {
        setSelectedUser(user);
        setActiveModal("status");
    };

    // Close modal
    const closeModal = () => {
        if (saving) return;

        setActiveModal(null);
        setSelectedUser(null);
    };

    // Save updated user status
    const handleSaveStatus = async (newStatus) => {
        if (!selectedUser) return;

        setSaving(true);
        setError("");

        try {
            await updateUserStatus(selectedUser.id, newStatus);

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user.id === selectedUser.id
                        ? { ...user, userStatus: newStatus }
                        : user
                )
            );

            setActiveModal(null);
            setSelectedUser(null);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update user status. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Account type and status filtering
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const accountType = String(
                user.accountType ?? ""
            ).toLowerCase();

            const isSeller =
                accountType === "seller" || accountType === "1";

            const isCollector =
                accountType === "collector" || accountType === "2";

            const isDeliveryBoy =
                accountType === "deliveryboy" || accountType === "4";

            // Account type filtering
            const matchesType =
                (filter === "All" &&
                    (isSeller || isCollector || isDeliveryBoy)) ||
                (filter === "Seller" && isSeller) ||
                (filter === "Collector" && isCollector) ||
                (filter === "DeliveryBoy" && isDeliveryBoy);

            // Normalize backend status values
            const statusMap = {
                "1": "Pending",
                "2": "Accept",
                "3": "Reject",
                "4": "Suspend"
            };

            const userStatus = statusMap[
                String(user.userStatus ?? "")
            ] ?? String(user.userStatus ?? "");

            const matchesStatus =
                statusFilter === "All" ||
                userStatus.toLowerCase() === statusFilter.toLowerCase();

            // Search filtering
            const query = search.trim().toLowerCase();

            const matchesSearch = [
                user.name,
                user.email,
                user.phone,
                user.address
            ].some((value) =>
                String(value ?? "").toLowerCase().includes(query)
            );

            return matchesType && matchesStatus && matchesSearch;
        });
    }, [users, search, filter, statusFilter]);

    // Statistics
    const sellers = users.filter((user) => {
        const type = String(user.accountType ?? "").toLowerCase();
        return type === "seller" || type === "1";
    }).length;

    const collectors = users.filter((user) => {
        const type = String(user.accountType ?? "").toLowerCase();
        return type === "collector" || type === "2";
    }).length;

    const deliveryBoys = users.filter((user) => {
        const type = String(user.accountType ?? "").toLowerCase();
        return type === "deliveryboy" || type === "4";
    }).length;

    return (
        <main className="users-page">

            <div className="users-page-header">
                <div>
                    <h1>Manage Users</h1>
                    <p>
                        View and manage registered sellers, collectors and delivery boys.
                    </p>
                </div>

                <button
                    className="users-refresh-btn"
                    onClick={fetchUsers}
                    disabled={loading}
                    title="Refresh users"
                >
                    <RefreshCw
                        size={17}
                        className={loading ? "users-spin" : ""}
                    />
                </button>
            </div>

            <UserStats
                total={sellers + collectors + deliveryBoys}
                sellers={sellers}
                collectors={collectors}
                deliveryBoys={deliveryBoys}
            />

            <section className="users-content">

                <div className="users-list-header">
                    <div>
                        <h2>Registered Users</h2>
                        <p>{filteredUsers.length} users found</p>
                    </div>
                </div>

                <UserToolbar
                    search={search}
                    setSearch={setSearch}
                    filter={filter}
                    setFilter={setFilter}
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                />

                {error && (
                    <div className="users-message error">
                        <p>{error}</p>
                        <button onClick={() => setError("")}>
                            Dismiss
                        </button>
                    </div>
                )}

                <UserTable
                    users={filteredUsers}
                    loading={loading}
                    onViewDetails={handleViewDetails}
                    onUpdateStatus={handleUpdateStatus}
                />

            </section>

            {/* User Details Modal */}
            {activeModal === "details" && (
                <UserDetailsModal
                    user={selectedUser}
                    onClose={closeModal}
                />
            )}

            {/* User Status Modal */}
            {activeModal === "status" && (
                <UserStatusModal
                    user={selectedUser}
                    onClose={closeModal}
                    onSave={handleSaveStatus}
                    saving={saving}
                />
            )}

        </main>
    );
}

export default UsersPage;