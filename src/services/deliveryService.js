import api from "./api";

export const createDelivery = async (data) => {
    const response = await api.post("/deliveries", data);
    return response.data;
};

export const getDeliveryById = async (id) => {
    const response = await api.get(`/deliveries/${id}`);
    return response.data;
};

export const getMyDeliveries = async () => {
    const response = await api.get("/deliveries/my");
    return response.data;
};

export const acceptDelivery = async (id, data) => {
    const response = await api.post(`/deliveries/${id}/accept`, data);
    return response.data;
};

export const completeDelivery = async (id) => {
    const response = await api.post(`/deliveries/${id}/complete`);
    return response.data;
};

export const cancelDelivery = async (id, data) => {
    const response = await api.post(`/deliveries/${id}/cancel`, data);
    return response.data;
};

export const getAllDeliveries = async ()=>{
    const response = await api.get(`/deliveries/all`)
    return response.data;
}