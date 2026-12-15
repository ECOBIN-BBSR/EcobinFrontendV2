import { Search } from "lucide-react";

function ProductToolbar({
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    categories,
    loading,
    error
}) {
    const formatCategory = category =>
        category
            .split("_")
            .map(word =>
                word.charAt(0) + word.slice(1).toLowerCase()
            )
            .join(" ");

    return (
        <div className="admin-products-toolbar">

            <div className="admin-products-search">
                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search by product or seller name..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                    disabled={loading || Boolean(error)}
                />
            </div>

            <label className="admin-products-category">
                <span>Category</span>

                <select
                    value={selectedCategory}
                    onChange={event =>
                        setSelectedCategory(event.target.value)
                    }
                    disabled={loading || Boolean(error)}
                >
                    <option value="All">All categories</option>

                    {categories.map(category => (
                        <option key={category} value={category}>
                            {formatCategory(category)}
                        </option>
                    ))}
                </select>
            </label>

        </div>
    );
}

export default ProductToolbar;