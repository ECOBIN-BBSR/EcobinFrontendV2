import { useEffect, useState } from "react";
import { X, Trash2 } from "lucide-react";

import ProductDetails from "../../products/ProductDetails";
import bidService from "../../../services/bidService";
import { deleteProduct } from "../../../services/productService";

function AdminProductDetails({ product, onClose, onDeleted }) {
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const [bidCheckStatus, setBidCheckStatus] = useState("loading");
    const [hasRunningBids, setHasRunningBids] = useState(false);
    const [bidCheckError, setBidCheckError] = useState("");
    const productId = product?.id ?? product?.Id;

    useEffect(() => {
        let isCurrent = true;
        setBidCheckStatus("loading");
        setHasRunningBids(false);
        setBidCheckError("");

        const checkProductBids = async () => {
            try {
                const bids = await bidService.getBidsByProduct(productId);
                if (!Array.isArray(bids)) {
                    throw new Error("The bid service returned an invalid response.");
                }

                if (isCurrent) {
                    setHasRunningBids(bids.length > 0);
                    setBidCheckStatus("complete");
                }
            } catch (bidError) {
                const message = bidError.response?.data?.message;
                const noBidsFound =
                    bidError.response?.status === 400 &&
                    typeof message === "string" &&
                    message.trim().toLowerCase() === "no bids found for this product";

                if (isCurrent) {
                    if (noBidsFound) {
                        setHasRunningBids(false);
                        setBidCheckStatus("complete");
                    } else {
                        console.error("Failed to check product bids:", bidError);
                        setBidCheckError(
                            message || bidError.message ||
                            "Unable to check whether this product has running bids."
                        );
                        setBidCheckStatus("error");
                    }
                }
            }
        };

        if (productId == null) {
            setBidCheckError("Unable to check bids because the product ID is unavailable.");
            setBidCheckStatus("error");
        } else {
            void checkProductBids();
        }

        return () => {
            isCurrent = false;
        };
    }, [productId]);

    if (!product) return null;

    const handleDelete = async () => {
        if (bidCheckStatus !== "complete" || hasRunningBids) {
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name ?? product.Name}"?`
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError("");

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
                {bidCheckStatus === "loading" && (
                    <p className="admin-product-delete-status" role="status">
                        Checking for running bids...
                    </p>
                )}
                {hasRunningBids && (
                    <p className="admin-product-delete-error" role="alert">
                        This product cannot be deleted because it has running bids.
                    </p>
                )}
                {bidCheckError && (
                    <p className="admin-product-delete-error" role="alert">
                        {bidCheckError} Deletion is unavailable until bid status can be verified.
                    </p>
                )}

                <div className="admin-product-details-actions">
                    <button
                        type="button"
                        className="admin-product-delete-button"
                        onClick={handleDelete}
                        disabled={deleting || bidCheckStatus !== "complete" || hasRunningBids}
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
