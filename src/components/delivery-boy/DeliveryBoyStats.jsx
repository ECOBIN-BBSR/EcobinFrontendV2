
import {
    Package,
    ClipboardList,
    Truck,
    CheckCircle
} from "lucide-react";

const DeliveryBoyStats = ({ stats }) => {
    const statCards = [
        {
            label: "Available Deliveries",
            value: stats?.available ?? 0,
            icon: Package,
            className: "pending"
        },
        {
            label: "My Deliveries",
            value: stats?.total ?? 0,
            icon: ClipboardList,
            className: "total"
        },
        {
            label: "In Progress",
            value: stats?.inProgress ?? 0,
            icon: Truck,
            className: "active"
        },
        {
            label: "Completed",
            value: stats?.completed ?? 0,
            icon: CheckCircle,
            className: "completed"
        }
    ];

    return (
        <div className="pickup-stats">
            {statCards.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div className="pickup-stat-card" key={stat.label}>
                        <div className={`pickup-stat-icon ${stat.className}`}>
                            <Icon size={22} />
                        </div>

                        <div>
                            <h3>{stat.value}</h3>
                            <p>{stat.label}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default DeliveryBoyStats;
