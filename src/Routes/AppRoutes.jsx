<<<<<<< HEAD

=======
>>>>>>> origin/main
import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/landing/LandingPage";
import Login from "../pages/Login";
import MyAccount from "../pages/account/MyAccount";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import BuyerDashboard from "../pages/collector/CollectorDashboard";
import SellerDashboard from "../pages/seller/SellerDashboard";
import SellerBidsPage from "../pages/seller/SellerBidsPage";
import MyProducts from "../pages/seller/MyProducts";
import AddProductPage from "../pages/seller/AddProductPage";
import ProductDetailsPage from "../pages/seller/ProductDetailsPage";
import BrowseProductsPage from "../pages/collector/BrowseProductsPage";
import MyBids from "../pages/collector/MyBids";
import RoutePlaceholder from "../pages/dashboard/RoutePlaceholder";
import ProtectedRoutes from "./ProtectedRoutes";
import SellerPickups from "../pages/seller/SellerPickups"
import CollectorPickups from "../pages/collector/CollectorPickups";
import Register from "../pages/Register";
import UsersPage from "../pages/superadmin/Users";
import SuperAdminProductsPage from "../pages/superadmin/SuperAdminProductsPage";

// NEW IMPORT
import ChatPage from "../pages/chat/ChatPage";

function DashboardAccess({ role }) {
    return <ProtectedRoutes allowedRoles={[role]} />;
}

function AppRoutes() {
    return (
        <Routes>
            {/* Landing Page */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

            <Route
                path="/unauthorized"
                element={<h1>Unauthorized Access</h1>}
            />

            {/* Collector Routes */}
            <Route element={<DashboardAccess role="Collector" />}>
                <Route
                    path="/collector"
                    element={<DashboardLayout role="Collector" />}
                >
                    <Route index element={<BuyerDashboard />} />

                    <Route
                        path="browse"
                        element={<BrowseProductsPage />}
                    />
                    <Route
                        path="browse/:productId"
                        element={
                            <ProductDetailsPage
                                backPath="/collector/browse"
                                backLabel="Browse Products"
                                description="Explore this product's details and listing information."
                                bidsPath="/collector/my-bids"
                                showBidPanel
                            />
                        }
                    />

                    <Route
                        path="my-bids"
                        element={<MyBids />}
                    />

                    <Route
                        path="my-pickups"
                        element={<RoutePlaceholder title="My Pickups" />}
                    />

                    {/* Collector Chat */}
                    <Route
                        path="my-chats"
<<<<<<< HEAD
                        element={<ChatPage />}
                    />

                    <Route
                        path="my-account"
                        element={<MyAccount />}
                    />
=======
                        element={<RoutePlaceholder title="My Chats" />}/>
                    <Route path="my-account" element={<MyAccount />}
                />
                <Route
                    path="pickups"
                    element={<CollectorPickups />}
                />
>>>>>>> origin/main
                </Route>
            </Route>

            {/* Seller Routes */}
            <Route element={<DashboardAccess role="Seller" />}>
                <Route
                    path="/seller"
                    element={<DashboardLayout role="Seller" />}
                >
                    <Route index element={<SellerDashboard />} />

                    <Route
                        path="my-products"
                        element={<MyProducts />}
                    />

                    <Route
                        path="add-product"
                        element={<AddProductPage />}
                    />

                    <Route
                        path="my-products/:productId"
                        element={<ProductDetailsPage sellerActions />}
                    />
<<<<<<< HEAD

                    <Route
                        path="bids"
                        element={<RoutePlaceholder title="Bids" />}
=======
                    <Route
                        path="bids"
                        element={<SellerBidsPage />}
>>>>>>> origin/main
                    />

                    {/* Seller Chat */}
                    <Route
                        path="chats"
                        element={<ChatPage />}
                    />

                    <Route
                        path="my-account"
                        element={<MyAccount />}
                    />

                    <Route
                        path="pickups"
                        element={<SellerPickups />}
                    />
                </Route>
            </Route>

<<<<<<< HEAD
            {/* Invalid Routes */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
=======
            {/* SuperAdmin Routes */}
            <Route element={<DashboardAccess role="SuperAdmin" />}>
                <Route
                    path="/superadmin"
                    element={<DashboardLayout role="SuperAdmin" />}
                >
                    <Route index element={<RoutePlaceholder title="SuperAdmin Dashboard" />} />

                    <Route path="users" element={<UsersPage title ="Manage Users" />} />

                    <Route
                        path="bids"
                        element={<RoutePlaceholder title="Manage Bids" />}
                    />
                    <Route
                        path="products"
                        element={<SuperAdminProductsPage />}
                    />

                    <Route
                        path="deliveries"
                        element={<RoutePlaceholder title="Manage Pickups / Deliveries" />}
                    />

                    <Route
                        path="my-account"
                        element={<MyAccount />}
                    />
                </Route>
            </Route>

            {/* Invalid routes */}
            <Route path="*" element={<Navigate to="/" replace />} />

>>>>>>> origin/main
        </Routes>
    );
}

export default AppRoutes;
