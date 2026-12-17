
import DeliveryStatusBadge from "./DeliveryStatusBadge";

function DeliveryTable({ deliveries, loading, onView }) {

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    if (loading) {
        return (
            <div className="delivery-table-container">
                <p className="delivery-table-message">
                    Loading deliveries...
                </p>
            </div>
        );
    }

    if (!deliveries.length) {
        return (
            <div className="delivery-table-container">
                <p className="delivery-table-message">
                    No deliveries found.
                </p>
            </div>
        );
    }

    return (
        <div className="delivery-table-container">
            <div className="delivery-table-scroll">
                <table className="admin-delivery-table">
                    <thead>
                        <tr>
                            <th>Delivery ID</th>
                            <th>Product</th>
                            <th>Seller</th>
                            <th>Collector</th>
                            <th>Delivery Boy</th>
                            <th>Status</th>
                            <th>Created</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {deliveries.map(delivery => (
                            <tr key={delivery.id}>

                                <td>
                                    <strong>#{delivery.id}</strong>
                                </td>

                                <td>
                                    <div className="delivery-product-cell">
                                        {delivery.product?.imageUrls?.[0] && (
                                            <img
                                                src={delivery.product.imageUrls[0]}
                                                alt={delivery.product.name}
                                            />
                                        )}

                                        <div>
                                            <strong>
                                                {delivery.product?.name || "Product unavailable"}
                                            </strong>

                                            <span>
                                                {delivery.product?.category || "-"}
                                            </span>
                                        </div>
                                    </div>
                                </td>

                                <td>
                                    <div className="delivery-user-cell">
                                        <strong>
                                            {delivery.seller?.name || "Unavailable"}
                                        </strong>
                                        <span>
                                            {delivery.seller?.email || "-"}
                                        </span>
                                    </div>
                                </td>

                                <td>
                                    <div className="delivery-user-cell">
                                        <strong>
                                            {delivery.collector?.name || "Unavailable"}
                                        </strong>
                                        <span>
                                            {delivery.collector?.email || "-"}
                                        </span>
                                    </div>
                                </td>

                                <td>
                                    <div className="delivery-user-cell">
                                        <strong>
                                            {delivery.deliveryBoy?.name || "Not assigned"}
                                        </strong>
                                        <span>
                                            {delivery.deliveryBoy?.email || "-"}
                                        </span>
                                    </div>
                                </td>

                                <td>
                                    <DeliveryStatusBadge
                                        status={delivery.status}
                                    />
                                </td>

                                <td>
                                    {formatDate(delivery.createdAt)}
                                </td>

                                <td>
                                    <button
                                        className="delivery-view-btn"
                                        onClick={() => onView(delivery)}
                                    >
                                        View
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default DeliveryTable;
