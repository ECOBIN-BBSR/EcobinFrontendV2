import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/landing/LandingPage";
import Login from "../pages/Login";
import Register from "../pages/Register";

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
import CollectorPickups from "../pages/collector/CollectorPickups";

import SellerPickups from "../pages/seller/SellerPickups";

import RoutePlaceholder from "../pages/dashboard/RoutePlaceholder";
import ProtectedRoutes from "./ProtectedRoutes";

import UsersPage from "../pages/superadmin/Users";
import SuperAdminProductsPage from "../pages/superadmin/SuperAdminProductsPage";
import SuperAdminBidsPage from "../pages/superadmin/SuperAdminBidsPage";
import SuperAdminDeliveriesPage from "../pages/superadmin/SuperAdminDeliveriesPage";

import AvailableDeliveries from "../pages/delivery-boy/AvailableDeliveries";
import DeliveryBoyDashboard from "../pages/delivery-boy/DeliveryBoyDashboard";
import MyDeliveries from "../pages/delivery-boy/MyDeliveries";

import ChatPage from "../pages/chat/ChatPage";

import SuperAdminDashboard from "../pages/superadmin/SuperAdminDashboard";
function DashboardAccess({ role }) {
    return <ProtectedRoutes allowedRoles={[role]} />;
}

function AppRoutes() {
    return (
        <Routes>

            {/* Public Routes */}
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

                    <Route path="my-bids" element={<MyBids />} />

                    <Route path="my-chats" element={<ChatPage />} />

                    <Route path="my-account" element={<MyAccount />} />

                    <Route path="pickups" element={<CollectorPickups />} />
                </Route>
            </Route>

            {/* Seller Routes */}
            <Route element={<DashboardAccess role="Seller" />}>
                <Route
                    path="/seller"
                    element={<DashboardLayout role="Seller" />}
                >
                    <Route index element={<SellerDashboard />} />

                    <Route path="my-products" element={<MyProducts />} />

                    <Route path="add-product" element={<AddProductPage />} />

                    <Route
                        path="my-products/:productId"
                        element={<ProductDetailsPage sellerActions />}
                    />

                    <Route path="bids" element={<SellerBidsPage />} />

                    <Route path="chats" element={<ChatPage />} />

                    <Route path="my-account" element={<MyAccount />} />

                    <Route path="pickups" element={<SellerPickups />} />
                </Route>
            </Route>

            {/* Delivery Boy Routes */}
            <Route element={<DashboardAccess role="DeliveryBoy" />}>
                <Route
                    path="/delivery-boy"
                    element={<DashboardLayout role="DeliveryBoy" />}
                >
                    <Route
                        index
                        element={<DeliveryBoyDashboard />}
                    />

                    <Route
                        path="available"
                        element={<AvailableDeliveries />}
                    />

                    <Route
                        path="my-deliveries"
                        element={<MyDeliveries />}
                    />

                    <Route
                        path="my-account"
                        element={<MyAccount />}
                    />
                </Route>
            </Route>

            {/* SuperAdmin Routes */}
            <Route element={<DashboardAccess role="SuperAdmin" />}>
                <Route
                    path="/superadmin"
                    element={<DashboardLayout role="SuperAdmin" />}
                >
                    <Route index element={<SuperAdminDashboard />} />

                    <Route
                        path="users"
                        element={<UsersPage title="Manage Users" />}
                    />

                    <Route
                        path="bids"
                        element={<SuperAdminBidsPage />}
                    />

                    <Route
                        path="products"
                        element={<SuperAdminProductsPage />}
                    />

                    <Route
                        path="deliveries"
                        element={<SuperAdminDeliveriesPage />}
                    />

                    <Route path="my-account" element={<MyAccount />} />
                </Route>
            </Route>

            {/* Invalid Routes */}
            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    );
}

export default AppRoutes;
