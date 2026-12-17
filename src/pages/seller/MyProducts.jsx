import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { getProductsByUser } from "../../services/productService";

import ProductOverview from "../../components/products/ProductOverview";

import "../../Styles/products/myProducts.css";

function MyProducts() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch products belonging to the logged-in seller
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getProductsByUser(user.userId);

                setProducts(data);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError(
                    err.response?.data?.message ||
                    "Unable to load your products. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        if (user?.userId) {
            fetchProducts();
        } else {
            setProducts([]);
            setLoading(false);
            setError("User information is unavailable.");
        }
    }, [user?.userId]);

    // Search products by name or category
    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return products;

        return products.filter(product =>
            product.name?.toLowerCase().includes(query) ||
            (product.categoryName ?? product.category?.name ?? product.category)
                ?.toLowerCase()
                .includes(query)
        );
    }, [products, search]);

    return (
        <div className="my-products-page">

            {/* Header */}
            <header className="my-products-header">
                <div>
                    <h1>My Products</h1>
                </div>

                <button
                    className="add-product-button"
                    onClick={() => navigate("/seller/add-product")}
                    type="button"
                >
                    <Plus size={18} />
                    <span>Add Product</span>
                </button>
            </header>

            {/* Search Toolbar */}
            <div className="my-products-toolbar">

                <label className="product-search">
                    <Search size={18} aria-hidden="true" />

                    <input
                        type="search"
                        aria-label="Filter products"
                        placeholder="Search products or categories"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>

                <p className="product-results-count">
                    {filteredProducts.length} of {products.length} products
                </p>

            </div>

            {/* Loading */}
            {loading && (
                <div className="products-loading">
                    Loading your products...
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="products-error">
                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={() => {
                            setLoading(true);
                            setError("");

                            getProductsByUser(user.userId)
                                .then(setProducts)
                                .catch(() => setError("Failed to load products."))
                                .finally(() => setLoading(false));
                        }}
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Product Grid */}
            {!loading && !error && (
                <div className="my-products-grid">

                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductOverview
                                key={product.id}
                                product={product}
                                onViewDetails={(p) =>
                                    navigate(`/seller/my-products/${p.id}`)
                                }
                            />
                        ))
                    ) : (
                        <div className="products-empty-state">
                            <Search size={22} aria-hidden="true" />

                            <h2>
                                {products.length === 0
                                    ? "No products uploaded yet"
                                    : "No products found"}
                            </h2>

                            <p>
                                {products.length === 0
                                    ? "Start by adding your first product."
                                    : "Try a different product name or category."}
                            </p>
                        </div>
                    )}

                </div>
            )}

        </div>
    );
}

export default MyProducts;
