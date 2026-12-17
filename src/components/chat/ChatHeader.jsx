function ChatHeader({ chat }) {
    return (
        <div className="chat-header">

            <div className="chat-product-avatar">
                {chat.avatar}
            </div>

            <div>
                <h3>{chat.name}</h3>
                <p>{chat.product}</p>
            </div>

        </div>
    );
}

export default ChatHeader;