
import api from "./api";

const PRODUCT_API = "/v1/products";
const PRODUCT_CATEGORY_API = "/v1/product-categories";

export const getAllProductCategories = async () => {
    const response = await api.get(PRODUCT_CATEGORY_API);
    return response.data;
};

export const createProductCategory = async (category) => {
    const response = await api.post(PRODUCT_CATEGORY_API, category);
    return response.data;
};

export const updateProductCategory = async (id, category) => {
    const response = await api.put(`${PRODUCT_CATEGORY_API}/${id}`, category);
    return response.data;
};

export const deleteProductCategory = async (id) => {
    const response = await api.delete(`${PRODUCT_CATEGORY_API}/${id}`);
    return response.data;
};

// GET: Get all active products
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

// GET: Get product by ID
export const getProductById = async (id) => {
    const response = await api.get(`${PRODUCT_API}/${id}`);
    return response.data;
};
// GET: Get product category by ID
export const getProductCategoryById = async (id) => {
    const response = await api.get(`${PRODUCT_CATEGORY_API}/${id}`);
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

// POST: Get products by IDs
export const getProductsByIds = async (productIds) => {
    const response = await api.post(
        `${PRODUCT_API}/by-ids`,
        { productIds }
    );

    return response.data;
};

// PATCH: Update product details
export const updateProduct = async (id, productData) => {
    const response = await api.patch(
        `${PRODUCT_API}/${id}`,
        productData
    );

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

// DELETE: Soft delete product
export const deleteProduct = async (id) => {
    const response = await api.delete(
        `${PRODUCT_API}/${id}`
    );

    return response.data;
};
