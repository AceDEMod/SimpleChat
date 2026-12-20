import "./stylesHeader/default.css"
import "./stylesHeader/chat.css"
import goBackFun from "../jsFunctions/backFun.js"
import removeFriend from "../jsFunctions/friend/removeFriend.js";

export default function Chat ({ setPage, mychats, refreshChats }) {
    
    async function handleRemove(index) {
        const selectedChat = mychats[index];

        if (!selectedChat || selectedChat.name === "empty" || !selectedChat.databaseId) {
            console.log("Please select a non empty chat!");
            return;
        }

        const confirmed = window.confirm(`Are you sure you want to remove ${selectedChat.name}?`);
        
        if (!confirmed) {
            return; 
        }

        await removeFriend(selectedChat, refreshChats);
    }

    //================================================================

    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Chat settings</h1>
                <button 
                className="backB"
                onClick={() => {goBackFun(setPage)}}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>Edit my chats:</h1>

                <div className="friends">
                {mychats.map((chat, index) => (
                    <div key={chat.id} 
                    className="myElement">
                        <p>{chat.name}</p>
                        <button 
                        className="removeB"
                        onClick={() => handleRemove(index)}
                        >Remove</button>
                    </div>
                    
                ))}
                </div>
            </div>

        </div>
    )
}