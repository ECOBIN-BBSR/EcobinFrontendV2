import { Search } from "lucide-react";

function UserToolbar({
    search,
    setSearch,
    filter,
    setFilter,
    statusFilter,
    setStatusFilter
}) {
    const accountFilters = [
        "All",
        "Seller",
        "Collector",
        "DeliveryBoy"
    ];

    const statusFilters = [
        "All",
        "Pending",
        "Accept",
        "Reject",
        "Suspend"
    ];

    const getFilterLabel = (item) => {
        if (item === "DeliveryBoy") return "Delivery Boys";
        return item;
    };

    return (
        <div className="users-toolbar-container">

            {/* Search */}
            <div className="users-search">
                <Search size={17} />

                <input
                    type="text"
                    placeholder="Search by name, email or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Combined Filters */}
            <div className="users-filter-section">

                <span className="users-filter-title">
                    Filter
                </span>

                <div className="users-filter-options">

                    {/* Account Type */}
                    {accountFilters.map((item) => (
                        <button
                            key={`type-${item}`}
                            className={filter === item ? "active" : ""}
                            onClick={() => setFilter(item)}
                        >
                            {getFilterLabel(item)}
                        </button>
                    ))}

                    <span className="users-filter-divider" />

                    {/* Account Status */}
                    {statusFilters.map((item) => (
                        <button
                            key={`status-${item}`}
                            className={
                                statusFilter === item ? "active" : ""
                            }
                            onClick={() => setStatusFilter(item)}
                        >
                            {item}
                        </button>
                    ))}

                </div>
            </div>

        </div>
    );
}

export default UserToolbar;