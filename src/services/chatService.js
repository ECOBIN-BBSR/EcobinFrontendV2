
import api from "./api";

// Fetch all chats for a user
export const getMyChats = async (userId) => {
    const response = await api.get("/chats");

    return response.data;
};

// Fetch messages for a specific chat
export const getChatMessages = async (chatId, userId) => {
    const response = await api.get(
        `/chats/${chatId}/messages`,
    );

    return response.data;
};

// Create or retrieve chat for an accepted bid
export const createOrGetChatRoom = async (bidId, userId) => {
    const response = await api.post(
        `/chats/bids/${bidId}`
    );

    return response.data;
};
