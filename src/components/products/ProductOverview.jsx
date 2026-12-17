
import { useState } from "react";
import { ArrowUpRight, Package } from "lucide-react";

import "../../Styles/products/productCards.css";

function ProductOverview({ product, onViewDetails }) {
    const [imageFailed, setImageFailed] = useState(false);
    const imageUrl = product.imageUrls?.[0];

    const formattedDate = product.createdAt
        ? new Date(product.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
        : "Date unavailable";

    return (
        <div className="product-overview-card">
            <div className="product-overview-image">
                {imageUrl && !imageFailed ? (
                    <img
                        src={imageUrl}
                        alt={product.name}
                        onError={() => setImageFailed(true)}
                    />
                ) : (
                    <div className="product-image-placeholder">
                        <Package size={34} strokeWidth={1.5} aria-hidden="true" />
                        <span>Product image coming soon</span>
                    </div>
                )}
            </div>

            <div className="product-overview-info">
                <span className="product-category">
                    {product.categoryName ?? product.category?.name ?? product.category}
                </span>
                <h3>{product.name}</h3>
                <p className="product-created-date">
                    Listed <time>{formattedDate}</time>
                </p>

                <button
                    className="product-overview-button"
                    onClick={() => onViewDetails?.(product)}
                    type="button"
                >
                    <span>View Details</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                </button>
            </div>
        </div>
    );
}

export default ProductOverview;
