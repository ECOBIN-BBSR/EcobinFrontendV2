
import { useEffect, useState } from "react";

import { getAllDeliveries } from "../../services/deliveryService";
import { getProductsByIds } from "../../services/productService";
import { getUsersByIds } from "../../services/userServices"; 

import DeliveryTable from "../../components/superadmin/deliveries/DeliveryTable";
import DeliveryDetailsModal from "../../components/superadmin/deliveries/DeliveryDetailsModal";

import "../../Styles//superadmin/superadmin-deliveries.css"

function SuperAdminDeliveriesPage() {
    const [deliveries, setDeliveries] = useState([]);
    const [selectedDelivery, setSelectedDelivery] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDeliveries = async () => {
        try {
            setLoading(true);
            setError("");

            // 1. Fetch all deliveries
            const deliveryData = await getAllDeliveries();

            if (!deliveryData || deliveryData.length === 0) {
                setDeliveries([]);
                return;
            }

            // 2. Extract unique product IDs
            const productIds = [
                ...new Set(
                    deliveryData.map(d => d.productId).filter(Boolean)
                )
            ];

            // 3. Extract unique user IDs
            const userIds = [
                ...new Set(
                    deliveryData.flatMap(d => [
                        d.sellerId,
                        d.collectorId,
                        d.deliveryBoyId
                    ]).filter(id => id != null)
                )
            ];

            // 4. Fetch products and users simultaneously
            const [products, users] = await Promise.all([
                productIds.length
                    ? getProductsByIds(productIds)
                    : Promise.resolve([]),

                userIds.length
                    ? getUsersByIds(userIds)
                    : Promise.resolve([])
            ]);

            // 5. Create lookup maps
            const productMap = new Map(
                products.map(product => [
                    String(product.id),
                    product
                ])
            );

            const userMap = new Map(
                users.map(user => [
                    String(user.id),
                    user
                ])
            );

            // 6. Enrich delivery records
            const enrichedDeliveries = deliveryData.map(delivery => ({
                ...delivery,

                product: productMap.get(String(delivery.productId)) || null,

                seller: userMap.get(String(delivery.sellerId)) || null,

                collector: userMap.get(String(delivery.collectorId)) || null,

                deliveryBoy: delivery.deliveryBoyId != null
                    ? userMap.get(String(delivery.deliveryBoyId)) || null
                    : null
            }));

            setDeliveries(enrichedDeliveries);

        } catch (err) {
            console.error("Failed to fetch deliveries:", err);
            setError(
                err.response?.data?.message ||
                "Failed to load deliveries."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDeliveries();
    }, []);

    return (
        <div className="admin-deliveries-page">

            <div className="admin-deliveries-header">
                <div>
                    <h1>Manage Deliveries</h1>
                    <p>
                        Monitor and manage all platform deliveries.
                    </p>
                </div>

                <button
                    className="delivery-refresh-btn"
                    onClick={fetchDeliveries}
                    disabled={loading}
                >
                    Refresh
                </button>
            </div>

            <div className="delivery-summary">
                <div className="delivery-summary-card">
                    <span>Total Deliveries</span>
                    <h2>{deliveries.length}</h2>
                </div>

                <div className="delivery-summary-card">
                    <span>Requested</span>
                    <h2>
                        {deliveries.filter(
                            d => d.status === "Requested"
                        ).length}
                    </h2>
                </div>

                <div className="delivery-summary-card">
                    <span>In Progress</span>
                    <h2>
                        {deliveries.filter(
                            d => ["Accepted", "Pickup", "InTransit"].includes(d.status)
                        ).length}
                    </h2>
                </div>

                <div className="delivery-summary-card">
                    <span>Delivered</span>
                    <h2>
                        {deliveries.filter(
                            d => d.status === "Delivered"
                        ).length}
                    </h2>
                </div>
            </div>

            {error && (
                <div className="delivery-error">
                    {error}
                </div>
            )}

            <DeliveryTable
                deliveries={deliveries}
                loading={loading}
                onView={setSelectedDelivery}
            />

            {selectedDelivery && (
                <DeliveryDetailsModal
                    delivery={selectedDelivery}
                    onClose={() => setSelectedDelivery(null)}
                />
            )}

        </div>
    );
}

export default SuperAdminDeliveriesPage;
