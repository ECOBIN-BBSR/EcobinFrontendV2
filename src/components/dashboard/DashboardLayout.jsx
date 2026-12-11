
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

import "../../Styles/dashboard.css";

function DashboardLayout({ role, activePath }) {

    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="dashboard-layout">

            {/* Fixed Top Navbar */}
            <Topbar
                onToggleSidebar={() => setCollapsed(!collapsed)}
            />

            {/* Sidebar */}
            <Sidebar
                role={role}
                collapsed={collapsed}
                activePath={activePath}
            />

            {/* Main Content */}
            <main
                className={`dashboard-main ${
                    collapsed ? "sidebar-collapsed" : ""
                }`}
            >
                <Outlet />
            </main>

        </div>
    );
}

export default DashboardLayout;
