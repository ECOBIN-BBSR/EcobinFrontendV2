
import DeliveryStatusBadge from "./DeliveryStatusBadge";

function DeliveryDetailsModal({ delivery, onClose }) {

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    const UserCard = ({ title, user }) => (
        <div className="delivery-modal-user">
            <h4>{title}</h4>

            {user ? (
                <>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                    <span>{user.phone || "No phone number"}</span>
                    <span>{user.address || "No address"}</span>
                </>
            ) : (
                <span>User not assigned or unavailable.</span>
            )}
        </div>
    );

    return (
        <div className="delivery-modal-overlay" onClick={onClose}>
            <div
                className="delivery-modal"
                onClick={e => e.stopPropagation()}
            >
                <div className="delivery-modal-header">
                    <div>
                        <h2>Delivery #{delivery.id}</h2>
                        <p>Complete delivery information</p>
                    </div>

                    <button onClick={onClose}>
                        &times;
                    </button>
                </div>

                <div className="delivery-modal-content">

                    <section className="delivery-modal-section">
                        <h3>Delivery Status</h3>

                        <DeliveryStatusBadge
                            status={delivery.status}
                        />
                    </section>

                    <section className="delivery-modal-section">
                        <h3>Product Information</h3>

                        <div className="delivery-modal-product">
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

                                <small>
                                    Product ID: {delivery.productId}
                                </small>
                            </div>
                        </div>
                    </section>

                    <section className="delivery-modal-section">
                        <h3>Associated Users</h3>

                        <div className="delivery-modal-users">
                            <UserCard
                                title="Seller"
                                user={delivery.seller}
                            />

                            <UserCard
                                title="Collector"
                                user={delivery.collector}
                            />

                            <UserCard
                                title="Delivery Boy"
                                user={delivery.deliveryBoy}
                            />
                        </div>
                    </section>

                    <section className="delivery-modal-section">
                        <h3>Delivery Information</h3>

                        <div className="delivery-modal-info">
                            <div>
                                <span>Pickup Address</span>
                                <strong>{delivery.pickupAddress || "-"}</strong>
                            </div>

                            <div>
                                <span>Destination Address</span>
                                <strong>{delivery.destinationAddress || "-"}</strong>
                            </div>

                            <div>
                                <span>Notes</span>
                                <strong>{delivery.notes || "No notes"}</strong>
                            </div>

                            <div>
                                <span>Selected Schedule ID</span>
                                <strong>{delivery.selectedScheduleId || "-"}</strong>
                            </div>
                        </div>
                    </section>

                    <section className="delivery-modal-section">
                        <h3>Delivery Timeline</h3>

                        <div className="delivery-modal-info">
                            <div>
                                <span>Created At</span>
                                <strong>{formatDate(delivery.createdAt)}</strong>
                            </div>

                            <div>
                                <span>Delivery Boy Accepted</span>
                                <strong>{formatDate(delivery.deliveryBoyAcceptedAt)}</strong>
                            </div>

                            <div>
                                <span>Picked Up</span>
                                <strong>{formatDate(delivery.pickedUpAt)}</strong>
                            </div>

                            <div>
                                <span>In Transit</span>
                                <strong>{formatDate(delivery.inTransitAt)}</strong>
                            </div>

                            <div>
                                <span>Delivered</span>
                                <strong>{formatDate(delivery.deliveredAt)}</strong>
                            </div>

                            <div>
                                <span>Last Updated</span>
                                <strong>{formatDate(delivery.updatedAt)}</strong>
                            </div>
                        </div>
                    </section>

                </div>

                <div className="delivery-modal-footer">
                    <button onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeliveryDetailsModal;
