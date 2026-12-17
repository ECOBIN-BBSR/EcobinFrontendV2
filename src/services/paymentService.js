
import api from "./api";

// Delivery Service: Create a payment
export const createPayment = async (data) => {
    const response = await api.post("/payments", data);
    return response.data;
};

// Seller / Buyer / Delivery Service: Get payment by ID
export const getPaymentById = async (paymentId) => {
    const response = await api.get(
        `/payments/${paymentId}`
    );
    return response.data;
};

// Seller / Buyer: Get my payments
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
