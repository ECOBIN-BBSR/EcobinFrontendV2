
import { useState } from "react";
import { CalendarDays, Layers3, Package, Scale } from "lucide-react";

import "../../Styles/products/productCards.css";

function ProductDetails({ product, onViewBids }) {
    const [imageFailed, setImageFailed] = useState(false);
    const categoryName = product.categoryName ??
        product.category?.name ??
        product.category ??
        "";
    const imageUrl = product.imageUrls?.[0];
    const createdDate = product.createdAt ? new Date(product.createdAt) : null;
    const formattedDate = createdDate && !Number.isNaN(createdDate.getTime())
        ? createdDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
        : "Date unavailable";
    const askingPrice = product.askingPrice != null &&
        product.askingPrice !== "" &&
        Number.isFinite(Number(product.askingPrice))
        ? new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR"
        }).format(Number(product.askingPrice))
        : "Not specified";
    const weight = product.weight != null &&
        product.weight !== "" &&
        Number.isFinite(Number(product.weight))
        ? `${Number(product.weight)} kg`
        : "Not specified";

    return (
        <div className="product-details-card">
            <div className="product-details-visual">
                {imageUrl && !imageFailed ? (
                    <img
                        className="product-details-image"
                        src={imageUrl}
                        alt={product.name || "Product"}
                        onError={() => setImageFailed(true)}
                    />
                ) : (
                    <div className="product-details-image product-details-image-placeholder">
                        <Package size={54} strokeWidth={1.35} aria-hidden="true" />
                        <span>Product image unavailable</span>
                    </div>
                )}
                <span className="product-details-image-caption">
                    {categoryName || "Product listing"}
                </span>
            </div>

            <div className="product-details-content">
                <div className="product-details-title-row">
                    <div>
                        <span className="product-details-heading">Product details</span>
                        <h2>{product.name || "Untitled product"}</h2>
                    </div>
                    <span className="product-details-category">
                        {categoryName || "Uncategorized"}
                    </span>
                </div>

                <div className="product-details-facts">
                    <div className="product-details-fact">
                        <span className="product-details-fact-icon"><Layers3 size={17} aria-hidden="true" /></span>
                        <span className="product-details-fact-copy">
                            <span>Condition</span>
                            <strong>{product.condition || "Not specified"}</strong>
                        </span>
                    </div>
                    <div className="product-details-fact">
                        <span className="product-details-fact-icon"><Scale size={17} aria-hidden="true" /></span>
                        <span className="product-details-fact-copy">
                            <span>Quantity</span>
                            <strong>{product.quantity ?? "Not specified"}</strong>
                        </span>
                    </div>
                    <div className="product-details-fact">
                        <span className="product-details-fact-icon"><Package size={17} aria-hidden="true" /></span>
                        <span className="product-details-fact-copy">
                            <span>Asking price</span>
                            <strong>{askingPrice}</strong>
                        </span>
                    </div>
                    <div className="product-details-fact">
                        <span className="product-details-fact-icon"><Scale size={17} aria-hidden="true" /></span>
                        <span className="product-details-fact-copy">
                            <span>Weight</span>
                            <strong>{weight}</strong>
                        </span>
                    </div>
                    <div className="product-details-fact">
                        <span className="product-details-fact-icon"><CalendarDays size={17} aria-hidden="true" /></span>
                        <span className="product-details-fact-copy">
                            <span>Listed on</span>
                            <strong>{formattedDate}</strong>
                        </span>
                    </div>
                </div>

                <section className="product-details-description">
                    <h3>About this product</h3>
                    <p>{product.description || "No description has been added for this product yet."}</p>
                </section>

                {onViewBids && (
                    <button
                        className="product-details-button"
                        onClick={() => onViewBids(product)}
                        type="button"
                    >
                        View Bids
                    </button>
                )}
            </div>

        </div>
    );
}

export default ProductDetails;
