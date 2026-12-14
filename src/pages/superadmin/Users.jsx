
import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Users } from "lucide-react";
import { getAllUsers } from "../../services/userServices";
import UserStats from "../../components/superadmin/users/UserStats";
import UserToolbar from "../../components/superadmin/users/UserToolbar";
import UserTable from "../../components/superadmin/users/UserTable";

import "../../Styles//superadmin/superadmin-users.css";

function UsersPage() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await getAllUsers();

            // Supports either an array or a common wrapped API response.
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

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const accountType = String(
                user.accountType ?? ""
            ).toLowerCase();

            // SuperAdmin accounts are not part of the Seller/Collector list.
            const isSeller = accountType === "seller" || accountType === "1";
            const isCollector = accountType === "collector" || accountType === "2";

            const matchesType =
                filter === "All" ||
                (filter === "Seller" && isSeller) ||
                (filter === "Collector" && isCollector);

            const query = search.toLowerCase();

            const matchesSearch = [
                user.name,
                user.email,
                user.phone,
                user.address
            ].some((value) =>
                String(value ?? "").toLowerCase().includes(query)
            );

            return matchesType && matchesSearch;
        });
    }, [users, search, filter]);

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
                    <p>View and manage registered sellers and collectors.</p>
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
                        <p>
                            {filteredUsers.length} users found
                        </p>
                    </div>
                </div>

                <UserToolbar
                    search={search}
                    setSearch={setSearch}
                    filter={filter}
                    setFilter={setFilter}
                />

                {error ? (
                    <div className="users-message error">
                        <p>{error}</p>
                        <button onClick={fetchUsers}>Try Again</button>
                    </div>
                ) : (
                    <UserTable
                        users={filteredUsers}
                        loading={loading}
                    />
                )}
            </section>
        </main>
    );
}

export default UsersPage;
