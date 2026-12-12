import {
    Package,
    Clock,
    Truck,
    CheckCircle2
} from "lucide-react";

function PickupStats({ stats }) {
    return (
        <div className="pickup-stats">
            <div className="pickup-stat-card">
                <div className="pickup-stat-icon green">
                    <Package />
                </div>
                <div>
                    <span>Total Requests</span>
                    <h2>{stats.total}</h2>
                </div>
            </div>

            <div className="pickup-stat-card">
                <div className="pickup-stat-icon orange">
                    <Clock />
                </div>
                <div>
                    <span>Pending</span>
                    <h2>{stats.pending}</h2>
                </div>
            </div>

            <div className="pickup-stat-card">
                <div className="pickup-stat-icon blue">
                    <Truck />
                </div>
                <div>
                    <span>Active</span>
                    <h2>{stats.active}</h2>
                </div>
            </div>

            <div className="pickup-stat-card">
                <div className="pickup-stat-icon green">
                    <CheckCircle2 />
                </div>
                <div>
                    <span>Completed</span>
                    <h2>{stats.completed}</h2>
                </div>
            </div>
        </div>
    );
}

export default PickupStats;