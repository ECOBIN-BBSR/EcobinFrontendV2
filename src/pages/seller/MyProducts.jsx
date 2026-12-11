import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";

import ProductOverview from "../../components/products/ProductOverview";

import "../../Styles/myProducts.css";

function MyProducts() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    // Temporary dummy products
    const [products] = useState([
        { id: 1, name: "Dell Inspiron 15", category: "LAPTOPS", imageUrls: [] },
        { id: 2, name: "HP EliteDesk", category: "COMPUTERS", imageUrls: [] },
        { id: 3, name: "Lenovo ThinkPad", category: "LAPTOPS", imageUrls: [] },
        { id: 4, name: "Samsung Monitor", category: "MONITORS", imageUrls: [] },
        { id: 5, name: "Canon Printer", category: "PRINTERS", imageUrls: [] },
        { id: 6, name: "iPhone 11", category: "MOBILES", imageUrls: [] },
        { id: 7, name: "Cisco Router", category: "NETWORKING", imageUrls: [] },
        { id: 8, name: "Logitech Keyboard", category: "ACCESSORIES", imageUrls: [] }
    ]);

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="my-products-page">

            <header className="my-products-header">
                <div>
                    <h1>My Products</h1>
                </div>

                <button
                    className="add-product-button"
                    onClick={() => navigate("/seller/add-product")}
                    type="button"
                >
                    <Plus size={18} />
                    <span>Add Product</span>
                </button>
            </header>

            <div className="my-products-toolbar">

                <label className="product-search">
                    <Search size={18} aria-hidden="true" />

                    <input
                        type="search"
                        aria-label="Filter products"
                        placeholder="Search products or categories"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>

                <p className="product-results-count">
                    {filteredProducts.length} of {products.length} products
                </p>
            </div>

            <div className="my-products-grid">

                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <ProductOverview
                            key={product.id}
                            product={product}
                            onViewDetails={(p) =>
                                navigate(`/seller/my-products/${p.id}`)
                            }
                        />
                    ))
                ) : (
                    <div className="products-empty-state">
                        <Search size={22} aria-hidden="true" />
                        <h2>No products found</h2>
                        <p>Try a different product name or category.</p>
                    </div>
                )}

            </div>

        </div>
    );
}

export default MyProducts;