
import { Search } from "lucide-react";

function UserToolbar({
    search,
    setSearch,
    filter,
    setFilter
}) {
    const filters = ["All", "Seller", "Collector"];

    return (
        <div className="users-toolbar">
            <div className="users-search">
                <Search size={17} />

                <input
                    type="text"
                    placeholder="Search by name, email or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="users-filters">
                {filters.map((item) => (
                    <button
                        key={item}
                        className={filter === item ? "active" : ""}
                        onClick={() => setFilter(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default UserToolbar;
