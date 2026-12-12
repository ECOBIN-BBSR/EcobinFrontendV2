import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import AddProduct from "../../components/products/AddProduct";
import { useAuth } from "../../context/AuthContext";
import { createProduct } from "../../services/productService";

function AddProductPage() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleSubmit = async ({ images, ...productData }) => {
        if (!user?.userId) {
            throw new Error("User information is unavailable. Please sign in again.");
        }

        await createProduct(
            { ...productData, userId: user.userId },
            images
        );
        navigate("/seller/my-products", { replace: true });
    };

    return (
        <div className="add-product-screen">
            <Link className="add-product-backlink" to="/seller/my-products">
                <ArrowLeft size={17} aria-hidden="true" />
                <span>Back to My Products</span>
            </Link>

            <header className="add-product-page-header">
                <h1>Add a product</h1>
                <p>Share the details and images of the item you want to list.</p>
            </header>

            <AddProduct onSubmit={handleSubmit} />
        </div>
    );
}

export default AddProductPage;
