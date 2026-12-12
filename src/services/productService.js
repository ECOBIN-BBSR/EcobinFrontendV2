
import api from "./api";

const PRODUCT_API = "http://localhost:8081/api/v1/products";

// GET: Get all products
export const getAllProducts = async () => {
    const response = await api.get(PRODUCT_API);
    return response.data;
};

// POST: Create a product with images
export const createProduct = async (productData, images = []) => {
    const formData = new FormData();

    formData.append(
        "product",
        new Blob(
            [JSON.stringify(productData)],
            { type: "application/json" }
        )
    );

    images.forEach((image) => {
        formData.append("images", image);
    });

    const response = await api.post(PRODUCT_API, formData, {
        headers: {
            "Content-Type": undefined,
        },
    });

    return response.data;
};

// PATCH: Update product status
export const updateProductStatus = async (id, status) => {
    const response = await api.patch(
        `${PRODUCT_API}/${id}/status`,
        { status }
    );

    return response.data;
};

// GET: Get product by ID
export const getProductById = async (id) => {
    const response = await api.get(`${PRODUCT_API}/${id}`);
    return response.data;
};

// GET: Get products by owner ID
export const getProductsByUser = async (userId) => {
    const response = await api.get(
        `${PRODUCT_API}/user/${userId}`
    );

    return response.data;
};

// GET: Get products by category
export const getProductsByCategory = async (category) => {
    const response = await api.get(
        `${PRODUCT_API}/category/${encodeURIComponent(category)}`
    );

    return response.data;
};
