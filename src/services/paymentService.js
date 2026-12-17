
import api from "./api";

// Seller: Create payment upon successful bid acceptance
export const createPayment = async ({
    bidId,
    sellerId,
    collectorId
}) => {
    const response = await api.post("/payments", {
        bidId,
        sellerId,
        collectorId
    });

    return response.data;
};

// Seller / Collector / Delivery Service: Get payment by ID
export const getPaymentById = async (paymentId) => {
    const response = await api.get(
        `/payments/${paymentId}`
    );

    return response.data;
};

// Seller / Collector: Get my payments
export const getMyPayments = async (signal) => {
    const response = await api.get("/payments/my", {
        signal
    });

    return response.data;
};

// Delivery Service: Activate a payment
export const activatePayment = async (paymentId) => {
    const response = await api.post(
        `/payments/${paymentId}/activate`
    );

    return response.data;
};

// Delivery Service: Confirm cash collection
export const completePayment = async (paymentId) => {
    const response = await api.post(
        `/payments/${paymentId}/complete`
    );

    return response.data;
};
