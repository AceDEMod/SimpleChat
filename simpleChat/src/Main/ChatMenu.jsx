import "./styles/chatmenu.css"
import { chat1, chat2, chat3, chat4, chat5, mychats } from './MockChats';

export default function ChatMenu({ onSelectChat, currentChat, 
    setCurrentChat }) {

    const myChats = mychats;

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