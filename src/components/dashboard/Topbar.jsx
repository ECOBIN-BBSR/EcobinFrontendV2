import { Menu, Bell, UserCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Topbar({ onToggleSidebar }) {

    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleMyAccount = () => {
        const role = user?.accountType;

        if (role === "Seller") {
            navigate("/seller/my-account");
        }
        else if (role === "Collector") {
            navigate("/collector/my-account");
        }else if (role === "DeliveryBoy") {
            navigate("/delivery-boy/my-account");
        }
        else if (role === "SuperAdmin") {
            navigate("/superadmin/my-account");
        }
        else if (role === "DeliveryBoy") {
            navigate("/delivery-boy/my-account");
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <header className="topbar">

            <div className="topbar-left">

                <button
                    className="menu-button"
                    onClick={onToggleSidebar}
                    aria-label="Toggle sidebar"
                    title="Toggle sidebar"
                >
                    <Menu size={22} />
                </button>

                <h2 className="topbar-brand">Ecobin</h2>

            </div>

            <div className="topbar-right">

                <button
                    className="topbar-icon"
                    aria-label="Notifications"
                    title="Notifications"
                >
                    <Bell size={21} />
                </button>

                <button
                    className="profile-button"
                    onClick={handleMyAccount}
                    title="My Account"
                >
                    <UserCircle size={21} />
                    <span>My Account</span>
                </button>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                    title="Logout"
                >
                    <LogOut size={19} />
                    <span>Logout</span>
                </button>

            </div>

        </header>
    );
}

export default Topbar;

