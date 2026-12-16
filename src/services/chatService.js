import axios from "axios";

const chatApi = axios.create({
    baseURL: "http://localhost:8083",
    headers: {
        "Content-Type": "application/json",
    },
});

// Fetch all chats for a user
export const getMyChats = async (userId) => {
    const response = await chatApi.get("/api/chats", {
        params: { userId },
    });

    return response.data;
};

// Fetch messages for a specific chat
export const getChatMessages = async (chatId, userId) => {
    const response = await chatApi.get(
        `/api/chats/${chatId}/messages`,
        {
            params: { userId },
        }
    );

    return response.data;
};

export default chatApi;