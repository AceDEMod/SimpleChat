import TextBox from "./TextBox";
import ChatMenu from "./ChatMenu";
import { useEffect, useState } from "react";

import { chat1, chat2, chat3 } from './MockChats';

import "./mainpage.css"

export default function MainPage (props) {

    // active chat and user
    const [messages, setMessages] = useState(chat1);
    const [currentChat, setCurrentChat] = useState(1);
    const currentUser = "Laze"; 

    return (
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
                    currentUser={currentUser}/>
            </div>
            
        </div>
    )
    
}