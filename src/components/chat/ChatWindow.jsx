import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

function ChatWindow({
    chat,
    currentUserId,
    onSendMessage,
}) {
    console.log("ChatWindow onSendMessage:", onSendMessage);
    console.log("Is function:", typeof onSendMessage === "function");
    if (!chat) {
        return (
            <div className="chat-window empty-chat">
                <p>Select a conversation to start chatting</p>
            </div>
        );
    }

    return (
        <div className="chat-window">
            <ChatHeader chat={chat} />

            <MessageList
                messages={chat.messages || []}
                currentUserId={currentUserId}
            />

            <MessageInput onSend={onSendMessage} />
        </div>
    );
}

export default ChatWindow;