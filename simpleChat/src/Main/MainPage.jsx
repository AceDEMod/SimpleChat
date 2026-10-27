import TextBox from "./TextBox";
import ChatMenu from "./ChatMenu";
import Header from "./Header";
import { useEffect, useState } from "react";

import { chat1, chat2, chat3, chat4, chat5, mychats } from './MockChats.js';

import "./mainpage.css"

export default function MainPage (props) {

    // active chat and user
    const [messages, setMessages] = useState(null);
    const [currentChat, setCurrentChat] = useState(null);
    const currentUser = "Laze"; 

    const getActiveChatName = () => {
        const foundChat = mychats.find(chat => chat.id === currentChat);
        return foundChat ? foundChat.name : "";
    };

    return (
        <div className="pageWrapper">
            
            <Header/>
            
            {/* main screen below */}
            <div className="mainContainer">
                <ChatMenu 
                    onSelectChat={(selectedChatData) => 
                        setMessages(selectedChatData)}
                    currentChat={currentChat}
                    setCurrentChat={setCurrentChat}
                />
            
                <div className="textContainer">
                    <TextBox 
                        messages={messages}
                        setMessages={setMessages} 
                        currentUser={currentUser}
                        chatName={getActiveChatName()}
                        currentChat={currentChat}/>
                </div>
            
            </div>
        </div>
        
    )
    
}