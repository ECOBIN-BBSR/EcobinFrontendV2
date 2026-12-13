import { useEffect, useState } from "react";
import { ArrowLeft, Package, RefreshCw } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import ProductDetails from "../../components/products/ProductDetails";
import ProductBidPanel from "../../components/products/ProductBidPanel";
import { getProductById } from "../../services/productService";

import "../../Styles/products/productDetailsPage.css";

function ProductDetailsPage({
    backPath = "/seller/my-products",
    backLabel = "My Products",
    description = "Review your listing and keep track of its activity.",
    bidsPath = "/seller/bids",
    showBidPanel = false
}) {
    const { productId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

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
                <ProductDetails
                    key={product.id || productId}
                    product={product}
                    onViewBids={() =>
                        navigate(bidsPath, {
                            state: { productId: product.id }
                        })
                    }
                />
            )}

            {!loading && !error && product && showBidPanel && (
                <ProductBidPanel product={product} />
            )}
        </div>
    );
}

export default ProductDetailsPage;