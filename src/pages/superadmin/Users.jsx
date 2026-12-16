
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

    // Selected user for the two modals
    const [selectedUser, setSelectedUser] = useState(null);

    // Which modal is currently open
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

            // Update local state without fetching all users again
            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user.id === selectedUser.id
                        ? { ...user, userStatus: newStatus }
                        : user
                )
            );

            setSelectedUser((previousUser) => ({
                ...previousUser,
                userStatus: newStatus
            }));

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

    // Search and account type filtering
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {

            const accountType = String(
                user.accountType ?? ""
            ).toLowerCase();

            const isSeller =
                accountType === "seller" || accountType === "1";

            const isCollector =
                accountType === "collector" || accountType === "2";

            // Account type filtering
            const matchesType =
                (filter === "All" && (isSeller || isCollector)) ||
                (filter === "Seller" && isSeller) ||
                (filter === "Collector" && isCollector);

            // Account status filtering
            const statusMap = {
                "1": "Pending",
                "2": "Active",
                "3": "Rejected",
                "4": "Suspended"
            };

            const userStatus = statusMap[
                String(user.userStatus ?? "")
            ] ?? String(user.userStatus ?? "");

            const matchesStatus =
                statusFilter === "All" ||
                userStatus.toLowerCase() === statusFilter.toLowerCase();

            // Search filtering
            const query = search.toLowerCase();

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

    const sellers = users.filter((user) => {
        const type = String(user.accountType).toLowerCase();
        return type === "seller" || type === "1";
    }).length;

    const collectors = users.filter((user) => {
        const type = String(user.accountType).toLowerCase();
        return type === "collector" || type === "2";
    }).length;

    return (
        <main className="users-page">

            <div className="users-page-header">
                <div>
                    <h1>Manage Users</h1>
                    <p>
                        View and manage registered sellers and collectors.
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
                total={sellers + collectors}
                sellers={sellers}
                collectors={collectors}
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
