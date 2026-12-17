
import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw, X } from "lucide-react";

import {
    createProductCategory,
    deleteProductCategory,
    getAllProductCategories,
    getAllProducts,
    updateProductCategory
} from "../../services/productService";
import { getAllUsers } from "../../services/userServices";

import ProductStats from "../../components/superadmin/products/ProductStats";
import ProductToolbar from "../../components/superadmin/products/ProductToolbar";
import ProductGrid from "../../components/superadmin/products/ProductGrid";
import AdminProductDetails from "../../components/superadmin/products/AdminProductDetails";

import "../../Styles/superadmin/superadmin-products.css";

function SuperAdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [categoryName, setCategoryName] = useState("");
    const [isSavingCategory, setIsSavingCategory] = useState(false);
    const [isDeletingCategory, setIsDeletingCategory] = useState(false);
    const [managedCategoryId, setManagedCategoryId] = useState("");
    const [categoryError, setCategoryError] = useState("");
    const [categoryManagerError, setCategoryManagerError] = useState("");
    const [categoryLoadError, setCategoryLoadError] = useState("");
    const [categorySuccess, setCategorySuccess] = useState("");

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [productResult, userResult, categoryResult] = await Promise.allSettled([
                getAllProducts(),
                getAllUsers(),
                getAllProductCategories()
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

            if (categoryResult.status === "fulfilled") {
                const categoryList = Array.isArray(categoryResult.value)
                    ? categoryResult.value
                    : categoryResult.value?.categories ?? categoryResult.value?.data ?? [];

                if (!Array.isArray(categoryList)) {
                    setCategoryLoadError("The category service returned an invalid category list.");
                } else {
                    setCategories(
                        [...categoryList].sort((first, second) =>
                            String(first.name ?? "").localeCompare(String(second.name ?? ""))
                        )
                    );
                    setManagedCategoryId(current =>
                        current && categoryList.some(category =>
                            String(category.id) === String(current)
                        )
                            ? current
                            : categoryList[0]?.id ?? ""
                    );
                    setCategoryLoadError("");
                }
            } else {
                console.error("Unable to fetch product categories:", categoryResult.reason);
                setCategoryLoadError(
                    categoryResult.reason.response?.data?.message ||
                    "Unable to load product categories."
                );
            }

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
        void Promise.resolve().then(fetchProducts);
    }, [fetchProducts]);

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

            const categoryId =
                product.categoryId ?? product.category?.id;

            const matchesSearch =
                productName.includes(query) ||
                sellerName.includes(query) ||
                description.includes(query) ||
                brand.includes(query);

            const matchesCategory =
                selectedCategory === "All" ||
                String(categoryId) === String(selectedCategory);

            return matchesSearch && matchesCategory;
        });
    }, [products, search, selectedCategory]);

    // Open selected product details
    const handleViewDetails = product => {
        setSelectedProduct(product);
    };

    // Close product details
    const closeCategoryModal = () => {
        if (isSavingCategory) {
            return;
        }

        setIsCategoryModalOpen(false);
        setEditingCategoryId(null);
        setCategoryName("");
        setCategoryError("");
    };

    const handleCreateCategory = async event => {
        event.preventDefault();
        const name = categoryName.trim();
        if (!name) {
            setCategoryError("Enter a category name.");
            return;
        }

        setIsSavingCategory(true);
        setCategoryError("");
        setCategorySuccess("");

        try {
            const category = editingCategoryId == null
                ? await createProductCategory({ name })
                : await updateProductCategory(editingCategoryId, { name });

            if (!category?.id || !category?.name) {
                throw new Error("The category service returned an invalid category.");
            }

            setCategories(current => {
                const withoutSavedCategory = current.filter(existing =>
                    String(existing.id) !== String(category.id) &&
                    String(existing.name ?? "").toLowerCase() !==
                        category.name.toLowerCase()
                );
                return [...withoutSavedCategory, category].sort((first, second) =>
                    first.name.localeCompare(second.name)
                );
            });
            if (editingCategoryId != null) {
                setProducts(current => current.map(product =>
                    String(product.categoryId) === String(category.id)
                        ? { ...product, categoryName: category.name }
                        : product
                ));
            } else {
                setManagedCategoryId(category.id);
            }
            setCategoryLoadError("");
            setCategoryName("");
            setIsCategoryModalOpen(false);
            setEditingCategoryId(null);
            setCategorySuccess(
                `Category "${category.name}" ${editingCategoryId == null ? "added" : "updated"}.`
            );
        } catch (createError) {
            setCategoryError(
                createError.response?.data?.message ||
                createError.message ||
                "Unable to add this category. Please try again."
            );
        } finally {
            setIsSavingCategory(false);
        }
    };

    const selectedManagedCategory = categories.find(category =>
        String(category.id) === String(managedCategoryId)
    );

    const handleEditCategory = () => {
        if (!selectedManagedCategory) {
            return;
        }

        setEditingCategoryId(selectedManagedCategory.id);
        setCategoryName(selectedManagedCategory.name);
        setCategoryError("");
        setCategorySuccess("");
        setIsCategoryModalOpen(true);
    };

    const handleDeleteCategory = async () => {
        if (!selectedManagedCategory || isDeletingCategory) {
            return;
        }

        if (!window.confirm(
            `Delete the "${selectedManagedCategory.name}" category?`
        )) {
            return;
        }

        setIsDeletingCategory(true);
        setCategoryManagerError("");
        setCategorySuccess("");

        try {
            await deleteProductCategory(selectedManagedCategory.id);
            setCategories(current => current.filter(category =>
                String(category.id) !== String(selectedManagedCategory.id)
            ));
            setManagedCategoryId("");
            setSelectedCategory(current =>
                String(current) === String(selectedManagedCategory.id) ? "All" : current
            );
            setCategorySuccess(`Category "${selectedManagedCategory.name}" deleted.`);
        } catch (deleteError) {
            setCategoryManagerError(
                deleteError.response?.data?.message ||
                "Unable to delete this category. It may still be assigned to products."
            );
        } finally {
            setIsDeletingCategory(false);
        }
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

                <div className="admin-products-header-actions">
                    <button
                        type="button"
                        className="admin-products-add-category-btn"
                        onClick={() => {
                            setCategoryError("");
                            setCategorySuccess("");
                            setIsCategoryModalOpen(true);
                        }}
                    >
                        <Plus size={17} />
                        Add Category
                    </button>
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
                </div>
            </header>

            {categorySuccess && (
                <p className="admin-products-category-success" role="status">
                    {categorySuccess}
                </p>
            )}

            <details className="admin-category-manager">
                <summary>Manage product categories ({categories.length})</summary>
                <div className="admin-category-manager-controls">
                    <label htmlFor="admin-category-manager-select">
                        Select a category
                    </label>
                    <div className="admin-category-manager-actions">
                        <select
                            id="admin-category-manager-select"
                            value={managedCategoryId}
                            onChange={event => {
                                setManagedCategoryId(event.target.value);
                                setCategoryManagerError("");
                            }}
                            disabled={categories.length === 0 || isDeletingCategory}
                        >
                            <option value="">Select category</option>
                            {categories.map(category => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <button
                            type="button"
                            onClick={handleEditCategory}
                            disabled={!selectedManagedCategory || isDeletingCategory}
                        >
                            Edit
                        </button>
                        <button
                            className="admin-category-manager-delete"
                            type="button"
                            onClick={handleDeleteCategory}
                            disabled={!selectedManagedCategory || isDeletingCategory}
                        >
                            {isDeletingCategory ? "Deleting..." : "Delete"}
                        </button>
                    </div>
                    {categories.length === 0 && !categoryLoadError && (
                        <p>No product categories are available.</p>
                    )}
                    {categoryManagerError && (
                        <p className="admin-category-manager-error" role="alert">
                            {categoryManagerError}
                        </p>
                    )}
                </div>
            </details>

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
                {categoryLoadError && (
                    <p className="admin-products-category-load-error" role="alert">
                        {categoryLoadError}
                    </p>
                )}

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

            {isCategoryModalOpen && (
                <div
                    className="admin-category-modal-overlay"
                    onClick={closeCategoryModal}
                >
                    <section
                        className="admin-category-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="admin-category-modal-title"
                        onClick={event => event.stopPropagation()}
                    >
                        <header className="admin-category-modal-header">
                            <div>
                                <h2 id="admin-category-modal-title">
                                    {editingCategoryId == null
                                        ? "Add product category"
                                        : "Edit product category"}
                                </h2>
                                <p>
                                    {editingCategoryId == null
                                        ? "Create a category that sellers can select for products."
                                        : "Update the category name used by product listings."}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={closeCategoryModal}
                                disabled={isSavingCategory}
                                aria-label="Close dialog"
                            >
                                <X size={20} />
                            </button>
                        </header>

                        <form onSubmit={handleCreateCategory}>
                            <label htmlFor="admin-category-name">Category name</label>
                            <input
                                id="admin-category-name"
                                type="text"
                                value={categoryName}
                                onChange={event => setCategoryName(event.target.value)}
                                maxLength={100}
                                placeholder="e.g. Home Appliances"
                                autoFocus
                                required
                            />
                            {categoryError && (
                                <p className="admin-category-modal-error" role="alert">
                                    {categoryError}
                                </p>
                            )}
                            <footer>
                                <button
                                    type="button"
                                    className="admin-category-cancel-btn"
                                    onClick={closeCategoryModal}
                                    disabled={isSavingCategory}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="admin-category-save-btn"
                                    disabled={isSavingCategory || !categoryName.trim()}
                                >
                                    {isSavingCategory
                                        ? editingCategoryId == null ? "Adding..." : "Saving..."
                                        : editingCategoryId == null ? "Add category" : "Save changes"}
                                </button>
                            </footer>
                        </form>
                    </section>
                </div>
            )}

        </main>
    );
}

export default SuperAdminProductsPage;
