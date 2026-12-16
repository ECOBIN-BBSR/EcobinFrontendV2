import AdminProductCard from "./AdminProductCard";

function ProductGrid({
    products,
    totalProducts,
    loading,
    error,
    onViewDetails,
    onRetry
}) {
    if (loading) {
        return (
            <div className="admin-products-message">
                <p>Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-products-message error">
                <p>{error}</p>

                <button type="button" onClick={onRetry}>
                    Try Again
                </button>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="admin-products-message">
                <h2>
                    {totalProducts === 0
                        ? "No products available"
                        : "No matching products found"}
                </h2>

                <p>
                    {totalProducts === 0
                        ? "Products listed by sellers will appear here."
                        : "Try searching with another product or seller name."}
                </p>
            </div>
        );
    }

    return (
        <div className="admin-products-grid">
            {products.map(product => (
                <AdminProductCard
                    key={product.id ?? product.Id}
                    product={product}
                    onViewDetails={onViewDetails}
                />
            ))}
        </div>
    );
}

export default ProductGrid;