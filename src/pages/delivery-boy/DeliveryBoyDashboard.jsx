import { useEffect, useState } from "react";
import { RefreshCw, Truck } from "lucide-react";

import {
    getAvailableDeliveries
} from "../../services/deliveryBoyService";

import {
    getMyDeliveries
} from "../../services/deliveryService";

import DeliveryBoyStats from "../../components/delivery-boy/DeliveryBoyStats";
import "../../Styles/delivery-boy/delivery-boy.css";

const DeliveryBoyDashboard = () => {
    const [stats, setStats] = useState({
        available: 0,
        total: 0,
        inProgress: 0,
        completed: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError("");

            const [availableData, myDeliveriesData] = await Promise.all([
                getAvailableDeliveries(),
                getMyDeliveries()
            ]);

            const available = Array.isArray(availableData)
                ? availableData
                : [];

            const myDeliveries = Array.isArray(myDeliveriesData)
                ? myDeliveriesData
                : [];

            const inProgress = myDeliveries.filter((delivery) => {
                const status = delivery.status ?? delivery.Status;

                return [
                    "DeliveryAssigned",
                    "Pickup",
                    "InTransit"
                ].includes(status);
            }).length;

            const completed = myDeliveries.filter((delivery) => {
                const status = delivery.status ?? delivery.Status;

                return status === "Delivered";
            }).length;

            setStats({
                available: available.length,
                total: myDeliveries.length,
                inProgress,
                completed
            });
        } catch (err) {
            console.error("Failed to fetch dashboard data:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load dashboard information."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    return (
        <div className="pickup-page">
            <div className="pickup-header">
                <div>
                    <h1>Delivery Boy Dashboard</h1>
                    <p>
                        Track your deliveries and manage your collection activities.
                    </p>
                </div>

                <button
                    className="pickup-secondary-btn"
                    onClick={fetchDashboardData}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div className="pickup-content">
                {error && (
                    <div className="pickup-message error">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="pickup-message">
                        Loading dashboard...
                    </div>
                ) : (
                    <>
                        <DeliveryBoyStats stats={stats} />

                        <div className="pickup-section-header">
                            <h2>
                                <Truck size={20} />
                                Delivery Overview
                            </h2>
                            <p>
                                Here's a summary of your delivery activities.
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default DeliveryBoyDashboard;
