import "./chatmenu.css"
import { chat1, chat2, chat3 } from './MockChats';

export default function ChatMenu({ onSelectChat, currentChat, 
    setCurrentChat }) {

    const myChats = [
        { id: 1, name: "Peter", unread: 2, messages: chat1 },
        { id: 2, name: "John", unread: 0, messages: chat2 },
        { id: 3, name: "Alex", unread: 1, messages: chat3 }
    ];

    const handleChatClick = (chat) => {
        onSelectChat(chat.messages);
        setCurrentChat(chat.id); 
    };

    return (
        <div className="chatContainer">
            {myChats.map((chat) => (
                    <button key={chat.id} 
                    className = {chat.id === currentChat ? 
                        "selectedChatItem" : "chatItem"}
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