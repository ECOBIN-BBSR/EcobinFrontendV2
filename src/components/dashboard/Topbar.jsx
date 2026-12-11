
import { Menu, Bell, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Topbar({ onToggleSidebar }) {

    const navigate = useNavigate();
    const { user } = useAuth();

    const handleMyAccount = () => {
        const role = user?.accountType;

        if (role === "Seller") {
            navigate("/seller/my-account");
        }
        else if (role === "Collector") {
            navigate("/collector/my-account");
        }
    };

    return (
        <header className="topbar">

            <div className="topbar-left">
                <button
                    className="menu-button"
                    onClick={onToggleSidebar}
                >
                    <Menu size={23} />
                </button>

                <h2>Ecobin</h2>
            </div>

            <div className="topbar-right">

                <button className="topbar-icon">
                    <Bell size={21} />
                </button>

                <button
                    className="profile-button"
                    onClick={handleMyAccount}
                >
                    <UserCircle size={24} />
                    <span>My Account</span>
                </button>

            </div>

        </header>
    );
}

export default Topbar;
