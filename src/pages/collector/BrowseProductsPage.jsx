import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import ProductOverview from "../../components/products/ProductOverview";
import { getAllProducts } from "../../services/productService";

import "../../Styles/products/browseProducts.css";

function BrowseProductsPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(
        location.state?.selectedCategory || "All"
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        let isCurrent = true;

        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const result = await getAllProducts();
                if (!Array.isArray(result)) {
                    throw new Error("The product service returned an invalid product list.");
                }

                if (isCurrent) {
                    setProducts(result);
                }
            } catch (err) {
                console.error("Failed to fetch products:", err);
                if (isCurrent) {
                    setProducts([]);
                    setError(
                        err.response?.data?.message ||
                        "Unable to load products. Please try again."
                    );
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            isCurrent = false;
        };
    }, [reloadCount]);

    const categories = useMemo(() => (
        [...new Map(
            products
                .filter(product => product.categoryId != null)
                .map(product => [
                    String(product.categoryId),
                    {
                        id: product.categoryId,
                        name: product.categoryName ?? product.category?.name ?? "Unnamed category"
                    }
                ])
        ).values()].sort((first, second) => first.name.localeCompare(second.name))
    ), [products]);

    const filteredProducts = useMemo(() => (
        selectedCategory === "All"
            ? products
            : products.filter(product =>
                String(product.categoryId) === String(selectedCategory)
            )
    ), [products, selectedCategory]);

    const viewProductDetails = product => {
        navigate(`/collector/browse/${product.id}`, {
            state: {
                backTo: {
                    pathname: "/collector/browse",
                    state: { selectedCategory }
                }
            }
        });
    };

    return (
        <main className="browse-products-page">
            <header className="browse-products-header">
                <div>
                    <h1>Browse Products</h1>
                    <p>Explore available products and find items by category.</p>
                </div>

                <label className="browse-category-filter">
                    <span>Category</span>
                    <select
                        aria-label="Filter products by category"
                        value={selectedCategory}
                        onChange={event => setSelectedCategory(event.target.value)}
                        disabled={loading || Boolean(error)}
                    >
                        <option value="All">All categories</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </label>
            </header>

            <p className="browse-products-count" aria-live="polite">
                {loading
                    ? "Loading products..."
                    : `Showing ${filteredProducts.length} of ${products.length} products`}
            </p>

            {error && (
                <div className="browse-products-message browse-products-error" role="alert">
                    <p>{error}</p>
                    <button
                        type="button"
                        onClick={() => setReloadCount(count => count + 1)}
                    >
                        Try again
                    </button>
                </div>
            )}

            {!loading && !error && (
                filteredProducts.length > 0 ? (
                    <div className="browse-products-grid">
                        {filteredProducts.map(product => (
                            <ProductOverview
                                key={product.id}
                                product={product}
                                onViewDetails={viewProductDetails}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="browse-products-message">
                        <h2>
                            {products.length === 0
                                ? "No products available yet"
                                : "No products in this category"}
                        </h2>
                        <p>
                            {products.length === 0
                                ? "Please check back later for new listings."
                                : "Choose another category to see more products."}
                        </p>
                    </div>
                )
            )}
        </main>
    );
}

export default BrowseProductsPage;
