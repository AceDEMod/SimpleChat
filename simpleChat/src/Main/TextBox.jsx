import "./styles/textbox.css"
import { useState, useEffect, useRef } from "react";

import enterAction from "../jsFunctions/sendMessage";

export default function TextBox({messages, setMessages, 
    currentUser, chatName, currentChat, currUserId, refreshChats, mychats}) {

    const [textValue, setTextValue] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);

    const fileInputRef = useRef(null);
    const messagesEndRef = useRef(null);

    //============= Functions ======================

    const scrollToBottom = () => {
        if (window.innerWidth <= 768) return;
        messagesEndRef.current?.scrollIntoView({ behavior: 
            "smooth" });
    };

    useEffect(() => {  
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        enterAction({
            refreshChats,
            textValue,
            setTextValue,
            selectedFile,
            setSelectedFile,
            setMessages,
            currentChat,
            chatName,
            currUserId,
            mychats,
            fileInputRef,
        });
    };
  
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
                            {msg.media_type?.startsWith("image") ? 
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
            placeholder="Type here:"
            spellCheck="false"
            id="textArea"
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();     
                }
            }}
            />

            <div className="areaB">
                <button className="enterB" onClick={handleSend}>
                    Enter
                </button>

                <input 
                    type="file" 
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        if (file.size > 50 * 1024 * 1024) {
                            alert("File is too large! Max file size is 50MB.");
                            e.target.value = "";
                            return;
                        }

                        setSelectedFile(file);
                    }}
                />

                <button 
                    type="button" 
                    className="fileB"
                    onClick={() => fileInputRef.current?.click()}
                    title={selectedFile ? selectedFile.name : "Attach file"}
                >
                    {selectedFile ? "✅ File" : "📎 File"}
                </button>
            </div>
                
        </div>
    </div>
    )
}