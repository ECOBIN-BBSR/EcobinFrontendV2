
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    Search,
    Gavel,
    ShoppingBag,
    PlusCircle,
    ClipboardList,
    User,
    Users,
    Truck,
    Wallet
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
            icon: User
        },
        {
            name: "My Pickups",
            path: "/collector/pickups",
            icon: User
        },
        {
            name: "Payments",
            path: "/collector/payments",
            icon: Wallet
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
            icon: User
        },
        {
            name: "Pickups",
            path: "/seller/pickups",
            icon: ClipboardList
        },
        {
            name: "Payments",
            path: "/seller/payments",
            icon: Wallet
        }
    ],
    SuperAdmin: [
        { 
            name: "Dashboard", 
            path: "/superadmin", 
            icon: LayoutDashboard 
        },
        { 
            name: "Users", 
            path: "/superadmin/users", 
            icon: Users },
        { 
            name: "Bids", 
            path: "/superadmin/bids", 
            icon: Gavel },
        { 
            name: "Pickups / Deliveries", 
            path: "/superadmin/deliveries", 
            icon: Truck 
        },
        { 
            name: "Products", 
            path: "/superadmin/products", 
            icon: Package
        }
    ]

};

function Sidebar({ role, collapsed, activePath }) {

    const items = navigation[role] || [];

    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

            <div className="sidebar-content">

                {items.map((item) => {

                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === `/${role.toLowerCase()}`}
                            className={({ isActive }) =>
                                `sidebar-link ${
                                    isActive || item.path === activePath
                                        ? "active"
                                        : ""
                                }`
                            }
                            title={collapsed ? item.name : ""}
                        >
                            <Icon size={20} />

                            {!collapsed && (
                                <span>{item.name}</span>
                            )}

                        </NavLink>
                    );
                })}

            </div>

        </aside>
    );
}

export default Sidebar;
