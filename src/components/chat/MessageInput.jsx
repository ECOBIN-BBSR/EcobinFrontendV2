import { useState } from "react";
import { Send } from "lucide-react";

function MessageInput({ onSend }) {

    console.log("MessageInput onSend:", onSend);
    console.log("Is function:", typeof onSend === "function");
    const [message, setMessage] = useState("");

    const handleSend = async (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        try {
            await onSend(message.trim());
            setMessage("");
        } catch (error) {
            console.error("Unable to send message:", error);
        }
    };

    return (
        <form
            className="message-input-container"
            onSubmit={handleSend}
        >
            <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit" disabled={!message.trim()}>
                Send <Send size={15} />
            </button>
        </form>
    );
}

export default MessageInput;