import api from "./api";

// Seller: Create a delivery request
export const createDelivery = async (data) => {
    const response = await api.post("/deliveries", data);
    return response.data;
};

// Seller / Collector: Get delivery by ID
export const getDeliveryById = async (deliveryId) => {
    const response = await api.get(`/deliveries/${deliveryId}`);
    return response.data;
};

// Seller / Collector: Get my deliveries
export const getMyDeliveries = async () => {
    const response = await api.get("/deliveries/my");
    return response.data;
};

// Collector: Accept a delivery
export const acceptDelivery = async (deliveryId, data) => {
    const response = await api.post(
        `/deliveries/${deliveryId}/accept`,
        data
    );
    return response.data;
};

// Collector: Start pickup
export const startPickup = async (deliveryId) => {
    const response = await api.post(
        `/deliveries/${deliveryId}/pickup`
    );
    return response.data;
};

// Collector: Complete delivery
export const completeDelivery = async (deliveryId) => {
    const response = await api.post(
        `/deliveries/${deliveryId}/complete`
    );
    return response.data;
};

// Seller / Collector: Cancel delivery
export const cancelDelivery = async (deliveryId, data) => {
    const response = await api.post(
        `/deliveries/${deliveryId}/cancel`,
        data
    );
    return response.data;
};

// Collector: Mark delivery as failed
export const failDelivery = async (deliveryId, data) => {
    const response = await api.post(
        `/deliveries/${deliveryId}/fail`,
        data
    );
    return response.data;
};
