import { useEffect, useState } from "react";
import {
    ArrowLeft,
    Package,
    Pencil,
    RefreshCw,
    Save,
    Trash2,
    X
} from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import ProductDetails from "../../components/products/ProductDetails";
import ProductBidPanel from "../../components/products/ProductBidPanel";
import {
    deleteProduct,
    getAllProductCategories,
    getProductById,
    updateProduct
} from "../../services/productService";
import bidService from "../../services/bidService";

import "../../Styles/products/productDetailsPage.css";

const getEditableProduct = product => ({
    name: product.name || "",
    description: product.description || "",
    categoryId: product.categoryId || "",
    condition: product.condition || "",
    brand: product.brand || "",
    model: product.model || "",
    quantity: product.quantity ?? 1,
    bidDeadline: (() => {
        const date = product.bidDeadline ? new Date(product.bidDeadline) : null;
        if (!date || Number.isNaN(date.getTime())) {
            return "";
        }

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    })()
});

function ProductDetailsPage({
    backPath = "/seller/my-products",
    backLabel = "My Products",
    description = "Review your listing and keep track of its activity.",
    bidsPath = "/seller/bids",
    showBidPanel = false,
    sellerActions = false
}) {
    const { productId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);
    const [bidCheckStatus, setBidCheckStatus] = useState("loading");
    const [bidCheckError, setBidCheckError] = useState("");
    const [hasRunningBids, setHasRunningBids] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState(null);
    const [actionError, setActionError] = useState("");
    const [actionMessage, setActionMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);
    const [categoryError, setCategoryError] = useState("");

    useEffect(() => {
        if (!sellerActions) {
            return undefined;
        }

        let isCurrent = true;

        const fetchCategories = async () => {
            try {
                const result = await getAllProductCategories();
                if (!Array.isArray(result)) {
                    throw new Error("The category service returned an invalid category list.");
                }

                if (isCurrent) {
                    setCategories(result);
                }
            } catch (fetchError) {
                if (isCurrent) {
                    setCategoryError(
                        fetchError.response?.data?.message ||
                        fetchError.message ||
                        "Unable to load product categories."
                    );
                }
            } finally {
                if (isCurrent) {
                    setCategoriesLoading(false);
                }
            }
        };

        fetchCategories();

        return () => {
            isCurrent = false;
        };
    }, [sellerActions]);

    useEffect(() => {
        let isCurrent = true;

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getProductById(productId);
                if (isCurrent) {
                    if (data) {
                        setProduct(data);
                    } else {
                        setProduct(null);
                        setError("This product could not be found.");
                    }
                }
            } catch (err) {
                console.error("Failed to fetch product details:", err);
                if (isCurrent) {
                    setProduct(null);
                    setError(
                        err.response?.data?.message ||
                        "Unable to load this product. Please try again."
                    );
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        };

        fetchProduct();

        return () => {
            isCurrent = false;
        };
    }, [productId, reloadCount]);

    useEffect(() => {
        if (!sellerActions || !product?.id) {
            return undefined;
        }

        let isCurrent = true;

        const checkProductBids = async () => {
            setBidCheckStatus("loading");
            setBidCheckError("");

            try {
                const bids = await bidService.getBidsByProduct(product.id);

                if (!Array.isArray(bids)) {
                    throw new Error("The bid service returned an invalid response.");
                }

                if (isCurrent) {
                    setHasRunningBids(bids.length > 0);
                    setBidCheckStatus("complete");
                }
            } catch (err) {
                const message = err.response?.data?.message;
                const noBidsFound =
                    err.response?.status === 400 &&
                    typeof message === "string" &&
                    message.trim().toLowerCase() === "no bids found for this product";

                if (isCurrent) {
                    if (noBidsFound) {
                        setHasRunningBids(false);
                        setBidCheckStatus("complete");
                    } else {
                        console.error("Failed to check product bids:", err);
                        setBidCheckError(
                            message || err.message ||
                            "Unable to check whether this product has running bids."
                        );
                        setBidCheckStatus("error");
                    }
                }
            }
        };

        checkProductBids();

        return () => {
            isCurrent = false;
        };
    }, [product?.id, sellerActions]);

    const handleEditStart = () => {
        if (!window.confirm(`Are you sure you want to edit "${product.name}"?`)) {
            return;
        }

        setEditForm(getEditableProduct(product));
        setActionError("");
        setActionMessage("");
        setIsEditing(true);
    };

    const handleEditChange = event => {
        const { name, value } = event.target;
        setEditForm(current => ({ ...current, [name]: value }));
    };

    const handleEditSubmit = async event => {
        event.preventDefault();
        setActionError("");
        setActionMessage("");

        try {
            setIsSaving(true);
            const payload = {
                ...editForm,
                quantity: Number(editForm.quantity)
            };
            const updatedDeadline = new Date(`${editForm.bidDeadline}T00:00:00`);
            const currentDeadline = new Date(product.bidDeadline);

            if (!Number.isNaN(currentDeadline.getTime())) {
                updatedDeadline.setHours(
                    currentDeadline.getHours(),
                    currentDeadline.getMinutes(),
                    currentDeadline.getSeconds(),
                    0
                );
            }

            payload.bidDeadline = updatedDeadline.toISOString();

            const updatedProduct = await updateProduct(product.id, payload);
            setProduct(current => ({
                ...current,
                ...editForm,
                quantity: Number(editForm.quantity),
                bidDeadline: payload.bidDeadline,
                ...(updatedProduct && typeof updatedProduct === "object"
                    ? updatedProduct
                    : {})
            }));
            setIsEditing(false);
            setActionMessage("Product details updated successfully.");
        } catch (err) {
            console.error("Failed to update product:", err);
            setActionError(
                err.response?.data?.message ||
                "Unable to update this product. Please try again."
            );
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        setActionError("");
        setActionMessage("");

        try {
            setIsDeleting(true);
            await deleteProduct(product.id);
            navigate(location.state?.backTo || backPath, { replace: true });
        } catch (err) {
            console.error("Failed to delete product:", err);
            setActionError(
                err.response?.data?.message ||
                "Unable to delete this product. Please try again."
            );
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="product-details-page">
            <Link
                className="product-details-backlink"
                to={location.state?.backTo || backPath}
            >
                <ArrowLeft size={17} aria-hidden="true" />
                <span>Back to {backLabel}</span>
            </Link>

            <header className="product-details-page-header">
                <h1>Product details</h1>
                <p>{description}</p>
            </header>

            {loading && (
                <div className="product-details-state" role="status">
                    <span className="product-details-loader" aria-hidden="true" />
                    <p>Loading product details...</p>
                </div>
            )}

            {!loading && error && (
                <div className="product-details-state product-details-state-error" role="alert">
                    <Package size={28} aria-hidden="true" />
                    <h2>We couldn’t load this product</h2>
                    <p>{error}</p>
                    <button
                        className="product-details-retry-button"
                        onClick={() => setReloadCount((count) => count + 1)}
                        type="button"
                    >
                        <RefreshCw size={16} aria-hidden="true" />
                        Try again
                    </button>
                </div>
            )}

            {!loading && !error && product && (
                <>
                    <ProductDetails
                        key={product.id || productId}
                        product={product}
                        onViewBids={() =>
                            navigate(bidsPath, {
                                state: { productId: product.id }
                            })
                        }
                    />

                    {sellerActions && (
                        <section className="seller-product-actions" aria-label="Product management">
                            {bidCheckStatus === "loading" && (
                                <p className="seller-product-action-status" role="status">
                                    Checking for running bids...
                                </p>
                            )}
                            {hasRunningBids && (
                                <p className="seller-product-action-warning" role="alert">
                                    This product cannot be edited or deleted because it has running bids.
                                </p>
                            )}
                            {bidCheckError && (
                                <p className="seller-product-action-error" role="alert">
                                    {bidCheckError} Editing and deletion are unavailable until the bid status can be verified.
                                </p>
                            )}
                            {actionError && (
                                <p className="seller-product-action-error" role="alert">
                                    {actionError}
                                </p>
                            )}
                            {actionMessage && (
                                <p className="seller-product-action-success" role="status">
                                    {actionMessage}
                                </p>
                            )}

                            {isEditing ? (
                                <form
                                    className="seller-product-edit-form"
                                    onSubmit={handleEditSubmit}
                                >
                                    <h2>Edit product details</h2>
                                    <label>
                                        Product name
                                        <input
                                            name="name"
                                            value={editForm.name}
                                            onChange={handleEditChange}
                                            required
                                        />
                                    </label>
                                    <label>
                                        Description
                                        <textarea
                                            name="description"
                                            value={editForm.description}
                                            onChange={handleEditChange}
                                            rows="4"
                                            required
                                        />
                                    </label>
                                    <div className="seller-product-edit-row">
                                        <label>
                                            Category
                                            <select
                                                name="categoryId"
                                                value={editForm.categoryId}
                                                onChange={handleEditChange}
                                                required
                                                disabled={categoriesLoading || Boolean(categoryError)}
                                            >
                                                <option value="">Select category</option>
                                                {categories.map(category => (
                                                    <option key={category.id} value={category.id}>
                                                        {category.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {categoryError && (
                                                <span className="seller-product-action-error" role="alert">
                                                    {categoryError}
                                                </span>
                                            )}
                                        </label>
                                        <label>
                                            Condition
                                            <input
                                                name="condition"
                                                value={editForm.condition}
                                                onChange={handleEditChange}
                                                required
                                            />
                                        </label>
                                    </div>
                                    <div className="seller-product-edit-row">
                                        <label>
                                            Brand
                                            <input
                                                name="brand"
                                                value={editForm.brand}
                                                onChange={handleEditChange}
                                            />
                                        </label>
                                        <label>
                                            Model
                                            <input
                                                name="model"
                                                value={editForm.model}
                                                onChange={handleEditChange}
                                            />
                                        </label>
                                    </div>
                                    <label>
                                        Quantity
                                        <input
                                            name="quantity"
                                            type="number"
                                            min="1"
                                            step="1"
                                            value={editForm.quantity}
                                            onChange={handleEditChange}
                                            required
                                        />
                                    </label>
                                    <label>
                                        Bid deadline
                                        <input
                                            name="bidDeadline"
                                            type="date"
                                            value={editForm.bidDeadline}
                                            onChange={handleEditChange}
                                            required
                                        />
                                    </label>
                                    <div className="seller-product-action-buttons">
                                        <button
                                            className="seller-product-action-button"
                                            type="submit"
                                            disabled={isSaving || hasRunningBids || bidCheckStatus !== "complete"}
                                        >
                                            <Save size={16} aria-hidden="true" />
                                            {isSaving ? "Saving..." : "Save changes"}
                                        </button>
                                        <button
                                            className="seller-product-action-button seller-product-action-button-secondary"
                                            type="button"
                                            onClick={() => setIsEditing(false)}
                                            disabled={isSaving}
                                        >
                                            <X size={16} aria-hidden="true" />
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="seller-product-action-buttons">
                                    <button
                                        className="seller-product-action-button"
                                        type="button"
                                        onClick={handleEditStart}
                                        disabled={hasRunningBids || bidCheckStatus !== "complete" || Boolean(bidCheckError) || isDeleting}
                                    >
                                        <Pencil size={16} aria-hidden="true" />
                                        Edit product
                                    </button>
                                    <button
                                        className="seller-product-action-button seller-product-action-button-danger"
                                        type="button"
                                        onClick={handleDelete}
                                        disabled={hasRunningBids || bidCheckStatus !== "complete" || Boolean(bidCheckError) || isDeleting}
                                    >
                                        <Trash2 size={16} aria-hidden="true" />
                                        {isDeleting ? "Deleting..." : "Delete product"}
                                    </button>
                                </div>
                            )}
                        </section>
                    )}
                </>
            )}

            {!loading && !error && product && showBidPanel && (
                <ProductBidPanel product={product} />
            )}
        </div>
    );
}

export default ProductDetailsPage;