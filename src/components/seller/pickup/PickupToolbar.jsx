import { Search } from "lucide-react";

const statuses = [
    "All",
    "Requested",
    "Accepted",
    "Pickup",
    "Delivered",
    "Cancelled",
    "Failed"
];

function PickupToolbar({
    search,
    setSearch,
    activeFilter,
    setActiveFilter
}) {
    return (
        <div className="pickup-toolbar">
            <div className="pickup-search">
                <Search size={18} />

                <input
                    placeholder="Search by pickup or product ID..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div className="pickup-filters">
                {statuses.map(status => (
                    <button
                        key={status}
                        className={activeFilter === status ? "active" : ""}
                        onClick={() => setActiveFilter(status)}
                    >
                        {status}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default PickupToolbar;