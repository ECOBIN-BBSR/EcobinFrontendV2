import { Package } from "lucide-react";

function ProductStats({ total }) {
    return (
        <section className="admin-products-summary">
            <div className="admin-products-summary-icon">
                <Package size={24} />
            </div>

            <div>
                <span>Total Products</span>
                <h2>{total}</h2>
            </div>
        </section>
    );
}

export default ProductStats;