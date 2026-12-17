import { useEffect, useState, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLocation } from "react-router-dom";
import { createChatWebSocket } from "../../services/chatWebSocket";
import {
    getMyChats,
    getChatMessages,
} from "../../services/chatService";
import { getAccessToken } from "../../services/api";
import ChatSidebar from "../../components/chat/ChatSidebar";
import ChatWindow from "../../components/chat/ChatWindow";

import "../../Styles/chat/chat.css";

function ChatPage() {
    const { user } = useAuth();
    const location = useLocation();
    const incomingChatId = location.state?.chatId;
    const userId = user?.userId;

    const [chats, setChats] = useState([]);
    const [selectedChatId, setSelectedChatId] = useState(null);
    const [messages, setMessages] = useState([]);

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [messagesLoading, setMessagesLoading] = useState(false);
    const [error, setError] = useState("");
    const chatConnectionRef = useRef(null);

    // 1. Fetch all chat rooms belonging to this user
    useEffect(() => {

        console.log("Auth user:", user);
        console.log("User ID:", userId);

        if (!userId) {
            console.log("No userId found. API call skipped.");
            return;
        }

        let active = true;

        const fetchChats = async () => {
            try {
                console.log("Calling GET /api/chats for:", userId);

                setLoading(true);
                setError("");

                const data = await getMyChats();

                console.log("Chats received:", data);
                console.log(
                    "Chat IDs returned by API:",
                    data.map(chat => ({
                        id: chat.id,
                        buyerId: chat.buyerId,
                        sellerId: chat.sellerId,
                        status: chat.status
                    }))
                );

                if (!active) return;

                setChats(data);

                if (data.length > 0) {
                    const targetChat = data.find(
                        (chat) => String(chat.id) === String(incomingChatId)
                    );

                    setSelectedChatId(
                        targetChat ? targetChat.id : data[0].id
                    );
                    console.log(
                        "Final selected chat ID:",
                        targetChat ? targetChat.id : data[0].id
                    );
                } else {
                    setSelectedChatId(null);
                }

            } catch (err) {
                console.error("Chat API error:", err);
                console.error("Error response:", err.response?.data);

                if (active) {
                    setError("Unable to load conversations.");
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchChats();

        return () => {
            active = false;
        };

    }, [userId, incomingChatId]);

    // 2. Fetch messages whenever a conversation is selected
    useEffect(() => {
        if (!selectedChatId || !userId) {
            setMessages([]);
            return;
        }

        let active = true;

        const fetchMessages = async () => {
            try {
                setMessagesLoading(true);
                setMessages([]);

                const data = await getChatMessages(
                    selectedChatId
                );

                if (active) {
                    setMessages(data);
                }

            } catch (err) {
                console.error("Failed to fetch messages:", err);

                if (active) {
                    setMessages([]);
                    setError("Unable to load messages.");
                }
            } finally {
                if (active) setMessagesLoading(false);
            }
        };

        fetchMessages();

        return () => {
            active = false;
        };
    }, [selectedChatId, userId]);

    // 3. Connect to WebSocket for the selected chat
    useEffect(() => {
        if (!selectedChatId || !userId) return;

        const accessToken = getAccessToken();

        if (!accessToken) {
            console.error("Access token is not available.");
            setError("Authentication token missing. Please log in again.");
            return;
        }
        console.log("Selected Chat ID:", selectedChatId);
        console.log("Authenticated User ID:", userId);

        const connection = createChatWebSocket({
            chatId: selectedChatId,
            userId,
            accessToken,

            onMessage: (receivedMessage) => {
                setMessages((previousMessages) => {
                    const alreadyExists = previousMessages.some(
                        (message) => message.id === receivedMessage.id
                    );

                    if (alreadyExists) return previousMessages;

                    return [...previousMessages, receivedMessage];
                });
            },
        });

        chatConnectionRef.current = connection;

        return () => {
            chatConnectionRef.current = null;
            connection.disconnect();
        };
    }, [selectedChatId, userId]);

    // 3. Prepare conversations for the UI
    const conversations = chats.map((chat) => ({
        ...chat,
        name: chat.productName || "Unnamed Product",
        product: "",
        avatar: (chat.productName || "P").charAt(0).toUpperCase(),
        lastMessage: "",
    }));

    const filteredConversations = conversations.filter((chat) =>
        chat.name.toLowerCase().includes(search.toLowerCase())
    );

    const selectedChat = conversations.find(
        (chat) => String(chat.id) === String(selectedChatId)
    );

    const chatForWindow = selectedChat
        ? { ...selectedChat, messages }
        : null;

    if (loading) {
        return <div className="chat-page">Loading conversations...</div>;
    }

    const handleSendMessage = (content) => {
        try {
            if (!chatConnectionRef.current) {
                throw new Error("Chat connection is not initialized.");
            }

            chatConnectionRef.current.publishMessage(content);

        } catch (error) {
            console.error("Message sending failed:", error);
            setError(error.message);
            throw error;
        }
    };

    return (
        <div className="chat-page">

            <div className="chat-page-header">
                <h2>Chats</h2>
            </div>

            {error && (
                <p className="chat-error">{error}</p>
            )}

            <div className="chat-container">

                <ChatSidebar
                    conversations={filteredConversations}
                    selectedChat={selectedChat}
                    onSelectChat={(chat) => {
                        setSelectedChatId(chat.id);
                        setError("");
                    }}
                    search={search}
                    setSearch={setSearch}
                />

                <ChatWindow
                    chat={chatForWindow}
                    currentUserId={Number(userId)}
                    onSendMessage={handleSendMessage}
                />

            </div>

            {messagesLoading && (
                <p className="chat-loading">Loading messages...</p>
            )}

        </div>
    );
}

export default ChatPage;