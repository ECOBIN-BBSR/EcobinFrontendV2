import api from "./api";

// Fetch all chats for a user
export const getMyChats = async (userId) => {
    const response = await api.get("/chats", {
        params: { userId },
    });

    return response.data;
};

// Fetch messages for a specific chat
export const getChatMessages = async (chatId, userId) => {
    const response = await api.get(
        `/chats/${chatId}/messages`,
        {
            params: { userId },
        }
    );

    return response.data;
};
