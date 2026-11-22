import TextBox from "./TextBox";
import ChatMenu from "./ChatMenu";
import Header from "./Header";
import { useEffect, useState } from "react";

import "./styles/mainpage.css"

export default function MainPage ({setPage, currentUser, mychats, currUserId, 
    refreshChats, markChatAsRead}) {

    // active chat and user
    const [messages, setMessages] = useState(null);
    const [currentChat, setCurrentChat] = useState(null);

    //=============================================
    const getActiveChatName = () => {
        const foundChat = mychats.find(chat => chat.id === currentChat);
        return foundChat ? foundChat.name : "no chat found";
    };

    // -----------------------

    // update chats if new message!
    useEffect(() => {
        if (currentChat && mychats[currentChat - 1]) {
            setMessages(mychats[currentChat - 1].messages);
        }
    }, [mychats, currentChat]);

    //=============================================

    return (
        <div className="pageWrapper">
            
            <Header
            setPage={setPage}
            />
            
            {/* main screen below */}
            <div className="mainContainer">
                <ChatMenu 
                    onSelectChat={(selectedChatData) => 
                        setMessages(selectedChatData)}
                    currentChat={currentChat}
                    setCurrentChat={setCurrentChat}
                    currUserId={currUserId}
                    mychats={mychats}
                    markChatAsRead={markChatAsRead}
                />
            
                <div className="textContainer">
                    <TextBox 
                        messages={messages}
                        setMessages={setMessages} 
                        currentUser={currentUser}
                        chatName={getActiveChatName()}
                        currentChat={currentChat}
                        currUserId={currUserId}
                        refreshChats={refreshChats}
                        mychats={mychats}
                        />
                </div>
            
            </div>
        </div>
        
    )
    
}