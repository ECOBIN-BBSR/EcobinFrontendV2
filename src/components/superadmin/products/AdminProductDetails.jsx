import { useState } from "react";
import { X, Trash2 } from "lucide-react";

import ProductDetails from "../../products/ProductDetails";
import { deleteProduct } from "../../../services/productService";

function AdminProductDetails({ product, onClose, onDeleted }) {
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    if (!product) return null;

    const handleDelete = async () => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name ?? product.Name}"?`
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError("");

            const productId = product.id ?? product.Id;

            await deleteProduct(productId);

            onDeleted(productId);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete product. Please try again."
            );
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div
            className="admin-product-details-overlay"
            onClick={onClose}
        >
            <div
                className="admin-product-details-modal"
                onClick={event => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="admin-product-details-close"
                    onClick={onClose}
                    aria-label="Close product details"
                >
                    <X size={22} />
                </button>

                <ProductDetails product={product} />

                <div className="admin-product-details-seller">
                    <span>Listed by</span>
                    <strong>
                        {product.seller?.name ??
                            product.seller?.Name ??
                            "Seller information unavailable"}
                    </strong>
                </div>

                {error && (
                    <p className="admin-product-delete-error">
                        {error}
                    </p>
                )}

                <div className="admin-product-details-actions">
                    <button
                        type="button"
                        className="admin-product-delete-button"
                        onClick={handleDelete}
                        disabled={deleting}
                    >
                        <Trash2 size={17} />
                        {deleting ? "Deleting..." : "Delete Product"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AdminProductDetails;
