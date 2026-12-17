function MessageBubble({ message, isOwn }) {
    return (
        <div
            className={`message-row ${
                isOwn ? "own-message" : "received-message"
            }`}
        >
            <div className="message-bubble">
                <p>{message.content}</p>
                <span>{message.time}</span>
            </div>
        </div>
    );
}

export default MessageBubble;