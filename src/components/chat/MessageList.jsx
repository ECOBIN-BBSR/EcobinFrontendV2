import MessageBubble from "./MessageBubble";

function MessageList({ messages, currentUserId }) {
    return (
        <div className="message-list">

            {messages.length === 0 ? (
                <p className="no-messages">
                    No messages yet. Start the conversation!
                </p>
            ) : (
                messages.map((message) => (
                    <MessageBubble
                        key={message.id}
                        message={message}
                        isOwn={message.senderId === currentUserId}
                    />
                ))
            )}

        </div>
    );
}

export default MessageList;