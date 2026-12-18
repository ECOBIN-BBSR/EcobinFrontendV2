import { Client } from "@stomp/stompjs";

export function createChatWebSocket({
    chatId,
    userId,
    accessToken, // Add this
    onMessage,
}) {
    const client = new Client({
        brokerURL: "wss://ecobingateway.onrender.com/ws-native",

        connectHeaders: {
            Authorization: `Bearer ${accessToken}`,
        },

        reconnectDelay: 5000,
        heartbeatIncoming: 4000,
        heartbeatOutgoing: 4000,

        onConnect: () => {
            console.log("STOMP connected");

            client.subscribe(`/topic/chats/${chatId}`, (message) => {
                try {
                    const receivedMessage = JSON.parse(message.body);
                    onMessage(receivedMessage);
                } catch (error) {
                    console.error("Invalid WebSocket message:", error);
                }
            });
        },

        onStompError: (frame) => {
            console.error("STOMP error:", frame.headers, frame.body);
        },

        onWebSocketError: (error) => {
            console.error("WebSocket error:", error);
        },
    });

    client.activate();

    return {
        publishMessage(content) {
            if (!client.connected) {
                throw new Error("WebSocket is not connected yet.");
            }

            client.publish({
                destination: "/app/chat.send",
                body: JSON.stringify({
                    chatId: Number(chatId),
                    senderId: Number(userId),
                    content,
                }),
            });
        },

        disconnect() {
            return client.deactivate();
        },
    };
}

