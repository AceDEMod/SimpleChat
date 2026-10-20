import "./chatmenu.css"

export default function ChatMenu(props) {

    const myChats = [
    { id: 1, name: "General Chat", unread: 2 },
    { id: 2, name: "Project Team", unread: 0 },
    { id: 3, name: "Random Stuff", unread: 5 }
    ];

    return (
        <div className="chatContainer">
            {myChats.map((chat) => (
                    <button key={chat.id} className="chatItem">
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