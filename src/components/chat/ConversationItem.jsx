function ConversationItem({ chat, selected, onClick }) {
    return (
        <div
            className={`conversation-item ${
                selected ? "selected" : ""
            }`}
            onClick={onClick}
        >
            <div className="conversation-avatar">
                {chat.avatar}
            </div>

            <div className="conversation-details">
                <h4>{chat.name}</h4>
                <p>{chat.lastMessage}</p>
            </div>
        </div>
    );
}

export default ConversationItem;