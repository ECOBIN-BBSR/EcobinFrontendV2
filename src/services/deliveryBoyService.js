import api from "./api";

export const getAvailableDeliveries = async () => {
    const response = await api.get("/delivery-boys/available");
    return response.data;
};

export const acceptDeliveryAssignment = async (id) => {
    const response = await api.post(`/delivery-boys/${id}/accept`);
    return response.data;
};

export const confirmPickup = async (id) => {
    const response = await api.post(`/delivery-boys/${id}/pickup`);
    return response.data;
};

export const startTransportation = async (id) => {
    const response = await api.post(`/delivery-boys/${id}/in-transit`);
    return response.data;
};

export const reportDeliveryFailure = async (id, data) => {
    const response = await api.post(`/delivery-boys/${id}/fail`, data);
    return response.data;
};