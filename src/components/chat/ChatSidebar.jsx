import { Search } from "lucide-react";
import ConversationItem from "./ConversationItem";

function ChatSidebar({
    conversations,
    selectedChat,
    onSelectChat,
    search,
    setSearch,
}) {
    return (
        <div className="chat-sidebar">

            <div className="chat-search">
                <Search size={16} />

                <input
                    type="text"
                    placeholder="Search conversations"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="conversation-list">

                {conversations.map((chat) => (
                    <ConversationItem
                        key={chat.id}
                        chat={chat}
                        selected={selectedChat?.id === chat.id}
                        onClick={() => onSelectChat(chat)}
                    />
                ))}

                {conversations.length === 0 && (
                    <p className="empty-conversations">
                        No conversations found.
                    </p>
                )}

            </div>

        </div>
    );
}

export default ChatSidebar;