import "./styles/chatmenu.css"

export default function ChatMenu({ onSelectChat, currentChat, 
    setCurrentChat, currUserId ,mychats, markChatAsRead }) {

    const handleChatClick = (chat) => {
        onSelectChat(chat.messages);
        setCurrentChat(chat.id); 
        if (chat.unread > 0) {
            markChatAsRead(chat.databaseId)
        }
    };

    return (
        <div className="chatContainer">
            {mychats.map((chat) => (
                    <button key={chat.id} 
                    className = {chat.id === currentChat ? 
                        "selectedChatItem" : 
                    chat.name === "empty" ?
                        "chatItem" : "chatItem2"}
                    onClick={() => handleChatClick(chat)}
                    >

                        <p className="chatName">{chat.name}</p>
                        { (chat.unread == 0) ? (
                            <p className="chatRead">
                            Unread messages: {chat.unread}</p>
                         ) : (
                            <p className="chatUnread">
                            Unread messages: {chat.unread}</p>
                        )}
                    </button>
                ))}
        </div>
    )
}