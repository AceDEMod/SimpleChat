import "./styles/textbox.css"
import { useState, useEffect, useRef } from "react";

import { supabase } from "../supabaseClient";

export default function TextBox({messages, setMessages, 
    currentUser, chatName, currentChat, currUserId, refreshChats, mychats}) {

    const [textValue, setTextValue] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);

    const fileInputRef = useRef(null);
    const messagesEndRef = useRef(null);

    //============= Functions ======================

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 
            "smooth" });
    };

    useEffect(() => {  
        scrollToBottom();
    }, [messages]);

    // --------------------

    function checkLen() {
        if (textValue.length <= 150) {
            return true;
        } else {
            //delete first message
            setTextValue("");
            console.log("Input too big!");
            return false;
        }
    }

    // ----------------------

    // enter message function:
    async function enterAction() {
    const hasText = textValue.trim() !== "";
    const hasFile = selectedFile !== null;

    // no input if no chat ========
    if (currentChat == null || chatName === "empty") {
        setTextValue("");
        setSelectedFile(null);
        alert("Please select a non empty chat!")
        return
    }
    //=============================

    if ((hasText && checkLen()) || hasFile) {
        
        let localFileUrl = null;
        let fileName = null;
        let fileType = null;

        if (selectedFile) {
            localFileUrl = URL.createObjectURL(selectedFile);
            fileName = selectedFile.name;
            fileType = selectedFile.type;
        }

        // get current chat database Id:
        const activeChat = mychats.find((chat) => chat.id === currentChat);

        // Safety guard in case the slot isn't found or has no databaseId
        if (!activeChat || !activeChat.databaseId) {
            alert("Invalid chat selected!");
            return;
        }

        // message block
        const newMessage = {
            chat_id: activeChat.databaseId,
            sender_id: currUserId,
            content: textValue,
            media_url: localFileUrl , // add fileUrl
            //fileName: fileName,
            media_type: fileType
        };

        // 1. Optimistically update UI right away ( localy! )
        setMessages((prev) => [...prev, newMessage]);

        setTextValue("");
        setSelectedFile(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        // ===========
        // 3. Send message to Supabase
        const { error } = await supabase
            .from("messages")
            .insert([newMessage]);

        if (error) {
            console.error("Error sending message:", error.message);
            alert("Failed to send message: " + error.message);
            return;
        }

        // 4. Reload chats so all slots sync with the database
        if (refreshChats) {
            await refreshChats();
        }
    }
}

    //=========================================

    return (
        <div className="mainDiv">
            <h1>{chatName}</h1>

            {/* Screen area */}

            <div id="chat" className="textContainer">
                {messages?.map((msg, index) => (
                <div key={index}>
                    <div 
                    className={msg.sender_id === currUserId ? 
                        "receverDiv" : "senderDiv"}
                    >
                        
                        {msg.content && <p>{msg.content}</p>}
                        
                        {msg.media_url && (
                        <div>
                            {msg.media_tuploadedFileUrlype 
                            && msg.media_type.startsWith("image/") ? 
                            (
                                <img 
                                src={msg.media_url} 
                                alt="upload preview" 
                                className="fileImg" 
                                />
                            ) : (
                                <a 
                                href={msg.media_url} 
                                target="_blank" 
                                rel="noopener noreferrer">
                                    📄 File
                                </a>
                            )}
                        </div>
                        )}
                    </div>
                </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

        {/* Input area */}

        <div className="inputArea"> 
            
            <textarea 
            className="chatBox" 
            placeholder="Type your message here..."
            spellCheck="false"
            id="textArea"
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                enterAction();     
                }
            }}
            />

            <div className="areaB">
                <button className="enterB" onClick={enterAction}>Enter</button>
                <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                />
            </div>
                
        </div>
    </div>
    )
}