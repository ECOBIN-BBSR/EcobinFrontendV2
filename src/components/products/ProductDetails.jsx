
import "../../Styles/productCards.css";

function ProductDetails({ product, onViewBids }) {

    return (
        <div className="product-details-card">

            <h3 className="product-details-heading">
                Product Details
            </h3>

            <div className="product-details-image">
                <img
                    src={product.imageUrls?.[0]}
                    alt={product.name}
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />
            </div>

            <div className="product-details-info">

                <h3>{product.name}</h3>

                <p>
                    Condition: {product.condition}
                </p>

                <p>
                    Category: {product.category}
                </p>

                <p>
                    Quantity: {product.quantity}
                </p>

                <p className="product-description">
                    Condition description: {product.description}
                </p>

            </div>

            <button
                className="product-details-button"
                onClick={() => onViewBids?.(product)}
            >
                View Bids
            </button>

        </div>
    );
}

export default ProductDetails;
