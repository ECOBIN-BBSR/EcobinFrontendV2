
import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";

import { getAllProducts } from "../../services/productService";
import { getAllUsers } from "../../services/userServices";

import ProductStats from "../../components/superadmin/products/ProductStats";
import ProductToolbar from "../../components/superadmin/products/ProductToolbar";
import ProductGrid from "../../components/superadmin/products/ProductGrid";
import AdminProductDetails from "../../components/superadmin/products/AdminProductDetails";

import "../../Styles/superadmin/superadmin-products.css";

function SuperAdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [productResult, userResult] = await Promise.allSettled([
                getAllProducts(),
                getAllUsers()
            ]);

            if (productResult.status === "rejected") {
                throw productResult.reason;
            }

            const productResponse = productResult.value;

            const productList = Array.isArray(productResponse)
                ? productResponse
                : productResponse?.products ?? productResponse?.data ?? [];

            if (!Array.isArray(productList)) {
                throw new Error("Invalid product response.");
            }

            let users = [];

            if (userResult.status === "fulfilled") {
                const userResponse = userResult.value;

                users = Array.isArray(userResponse)
                    ? userResponse
                    : userResponse?.users ?? userResponse?.data ?? [];

                if (!Array.isArray(users)) {
                    users = [];
                }
            } else {
                console.error(
                    "Unable to fetch seller information:",
                    userResult.reason
                );
            }

            const sellers = users.filter(user => {
                const accountType = String(
                    user.accountType ?? user.AccountType ?? ""
                ).toLowerCase();

                return accountType === "seller" || accountType === "1";
            });

            const sellerMap = new Map(
                sellers.map(seller => [
                    String(seller.id ?? seller.Id),
                    seller
                ])
            );

            const enrichedProducts = productList.map(product => {
                const ownerId = product.ownerId ?? product.OwnerId;

                return {
                    ...product,
                    seller: sellerMap.get(String(ownerId)) ?? null
                };
            });

            setProducts(enrichedProducts);

        } catch (err) {
            console.error("Failed to fetch products:", err);

            setProducts([]);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load products. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    const handleProductDeleted = deletedProductId => {
        setProducts(current =>
            current.filter(
                product =>
                    String(product.id ?? product.Id) !==
                    String(deletedProductId)
            )
        );

        setSelectedProduct(null);
    };

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const categories = useMemo(() => {
        return [
            ...new Set(
                products
                    .map(product => product.category ?? product.Category)
                    .filter(category =>
                        typeof category === "string" && category.trim()
                    )
            )
        ].sort((a, b) => a.localeCompare(b));
    }, [products]);

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        return products.filter(product => {
            const productName = String(
                product.name ?? product.Name ?? ""
            ).toLowerCase();

            const sellerName = String(
                product.seller?.name ??
                product.seller?.Name ??
                ""
            ).toLowerCase();

            const description = String(
                product.description ?? product.Description ?? ""
            ).toLowerCase();

            const brand = String(
                product.brand ?? product.Brand ?? ""
            ).toLowerCase();

            const category =
                product.category ?? product.Category;

            const matchesSearch =
                productName.includes(query) ||
                sellerName.includes(query) ||
                description.includes(query) ||
                brand.includes(query);

            const matchesCategory =
                selectedCategory === "All" ||
                category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [products, search, selectedCategory]);

    // Open selected product details
    const handleViewDetails = product => {
        setSelectedProduct(product);
    };

    // Close product details
    const handleCloseDetails = () => {
        setSelectedProduct(null);
    };

    return (
        <main className="admin-products-page">

            <header className="admin-products-header">
                <div>
                    <h1>Manage Products</h1>
                    <p>
                        View all products listed by registered sellers.
                    </p>
                </div>

                <button
                    type="button"
                    className="admin-products-refresh-btn"
                    onClick={fetchProducts}
                    disabled={loading}
                    title="Refresh products"
                >
                    <RefreshCw
                        size={17}
                        className={loading ? "admin-products-spin" : ""}
                    />
                </button>
            </header>

            <ProductStats total={products.length} />

            <section className="admin-products-content">

                <div className="admin-products-list-header">
                    <div>
                        <h2>All Products</h2>

                        <p>
                            {loading
                                ? "Loading products..."
                                : `Showing ${filteredProducts.length} of ${products.length} products`}
                        </p>
                    </div>
                </div>

                <ProductToolbar
                    search={search}
                    setSearch={setSearch}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    categories={categories}
                    loading={loading}
                    error={error}
                />

                <ProductGrid
                    products={filteredProducts}
                    totalProducts={products.length}
                    loading={loading}
                    error={error}
                    onViewDetails={handleViewDetails}
                    onRetry={fetchProducts}
                />

            </section>

            {selectedProduct && (
                <AdminProductDetails
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onDeleted={handleProductDeleted}
                />
            )}

        </main>
    );
}

export default SuperAdminProductsPage;
