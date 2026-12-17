import {
    Package,
    Clock,
    Truck,
    CheckCircle
} from "lucide-react";

function CollectorPickupStats({ stats = {} }) {
    const items = [
        {
            label: "Total Deliveries",
            value: stats.total ?? 0,
            icon: Package,
            color: "green"
        },
        {
            label: "Pending Requests",
            value: stats.pending ?? 0,
            icon: Clock,
            color: "orange"
        },
        {
            label: "Active Deliveries",
            value: stats.active ?? 0,
            icon: Truck,
            color: "blue"
        },
        {
            label: "Completed",
            value: stats.completed ?? 0,
            icon: CheckCircle,
            color: "green"
        }
    ];

    return (
        <div className="pickup-stats">
            {items.map(item => {
                const Icon = item.icon;

                return (
                    <div className="pickup-stat-card" key={item.label}>
                        <div className={`pickup-stat-icon ${item.color}`}>
                            <Icon size={22} />
                        </div>

                        <div>
                            <span>{item.label}</span>
                            <h2>{item.value}</h2>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default CollectorPickupStats;