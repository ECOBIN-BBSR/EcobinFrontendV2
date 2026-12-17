import { Search } from "lucide-react";

const FILTERS = [
    "All",
    "Requested",
    "Accepted",
    "DeliveryAssigned",
    "Pickup",
    "InTransit",
    "Delivered",
    "Cancelled",
    "Failed"
];

function CollectorPickupToolbar({
    search,
    onSearchChange,
    activeFilter,
    onFilterChange
}) {
    return (
        <div className="pickup-toolbar">

            <div className="pickup-search">
                <Search size={17} />

                <input
                    type="text"
                    placeholder="Search by product name, seller name or address..."
                    value={search}
                    onChange={e => onSearchChange(e.target.value)}
                />
            </div>

            <div className="pickup-filters">
                {FILTERS.map(filter => (
                    <button
                        key={filter}
                        type="button"
                        className={activeFilter === filter ? "active" : ""}
                        onClick={() => onFilterChange(filter)}
                    >
                        {filter === "DeliveryAssigned"
                            ? "Delivery Assigned"
                            : filter}
                    </button>
                ))}
            </div>

        </div>
    );
}

export default CollectorPickupToolbar;
