import ProductOverview from "../../products/ProductOverview";

function AdminProductCard({ product, onViewDetails }) {
    const sellerName =
        product.seller?.name ??
        product.seller?.Name ??
        "Seller information unavailable";

    return (
        <div className="admin-product-item">

            <div className="admin-product-seller">
                <span>Listed by</span>
                <strong>{sellerName}</strong>
            </div>

            <ProductOverview
                product={product}
                onViewDetails={onViewDetails}
            />

        </div>
    );
}

export default AdminProductCard;