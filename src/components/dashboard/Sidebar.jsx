
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Package,
    Search,
    Gavel,
    MessageCircle,
    Truck,
    ClipboardList
} from "lucide-react";

const navigation = {

    Collector: [
        {
            name: "Dashboard",
            path: "/collector",
            icon: LayoutDashboard
        },
        {
            name: "Browse Products",
            path: "/collector/browse",
            icon: Search
        },
        {
            name: "My Bids",
            path: "/collector/my-bids",
            icon: Gavel
        },
        {
            name: "My Chats",
            path: "/collector/my-chats",
            icon: MessageCircle
        },
        {
            name: "My Pickups",
            path: "/collector/my-pickups",
            icon: Truck
        }
    ],

    Seller: [
        {
            name: "Dashboard",
            path: "/seller",
            icon: LayoutDashboard
        },
        {
            name: "My Products",
            path: "/seller/my-products",
            icon: Package
        },
        {
            name: "Bids",
            path: "/seller/bids",
            icon: Gavel
        },
        {
            name: "Chats",
            path: "/seller/chats",
            icon: MessageCircle
        },
        {
            name: "Pickups",
            path: "/seller/pickups",
            icon: ClipboardList
        }
    ]

};

function Sidebar({ role, collapsed }) {

    const items = navigation[role] || [];

    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

            <div className="sidebar-content">

                <div className="sidebar-section-label">
                    MENU
                </div>

                <nav className="sidebar-navigation">

                    {items.map((item) => {

                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === `/${role.toLowerCase()}`}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                                title={collapsed ? item.name : undefined}
                                aria-label={item.name}
                            >
                                <span className="sidebar-icon">
                                    <Icon size={20} strokeWidth={2} />
                                </span>

                                {!collapsed && (
                                    <span className="sidebar-link-text">
                                        {item.name}
                                    </span>
                                )}

                            </NavLink>
                        );
                    })}

                </nav>

            </div>

        </aside>
    );
}

export default Sidebar;
