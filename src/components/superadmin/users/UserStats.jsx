
import { Users, Store, Truck } from "lucide-react";

function UserStats({ total, sellers, collectors }) {
    const stats = [
        {
            label: "Total Users",
            value: total,
            icon: Users,
            color: "green"
        },
        {
            label: "Sellers",
            value: sellers,
            icon: Store,
            color: "blue"
        },
        {
            label: "Collectors",
            value: collectors,
            icon: Truck,
            color: "orange"
        }
    ];

    return (
        <div className="users-stats">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div className="users-stat-card" key={stat.label}>
                        <div className={`users-stat-icon ${stat.color}`}>
                            <Icon size={22} />
                        </div>

                        <div>
                            <span>{stat.label}</span>
                            <h2>{stat.value}</h2>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default UserStats;
