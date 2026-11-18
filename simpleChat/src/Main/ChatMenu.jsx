import "./styles/chatmenu.css"
//import { mychats } from './MockChats';
// for testing only!

export default function ChatMenu({ onSelectChat, currentChat, 
    setCurrentChat, mychats }) {

    const myChats = mychats;

    const handleChatClick = (chat) => {
        // add here changes to chat??
        
        onSelectChat(chat.messages);
        setCurrentChat(chat.id); 
    };

    return (
        <div className="chatContainer">
            {myChats.map((chat) => (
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