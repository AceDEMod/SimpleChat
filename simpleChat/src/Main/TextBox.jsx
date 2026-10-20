import "./textbox.css"
import { useState, useEffect, useRef } from "react";

export default function TextBox(props) {
    // for testing
    var currentUser = "Laze";

    const [textValue, setTextValue] = useState("");
    const [messages, setMessages] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);

    const fileInputRef = useRef(null);
    const messagesEndRef = useRef(null);

    //============= Functions ======================

    // 2. Function to scroll to the bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // 3. Trigger the scroll whenever the 'messages' array changes
    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // --------------------

    function checkLen() {
        if (textValue.length <= 300) {
            return true;
        } else {
            setTextValue("");
            console.log("Input too big!");
            return false;
        }
    }

    // ----------------------

    // enter message function:
    function enterAction() {
    const hasText = textValue.trim() !== "";
    const hasFile = selectedFile !== null;

    if ((hasText && checkLen()) || hasFile) {
        
        let localFileUrl = null;
        let fileName = null;
        let fileType = null;

        if (selectedFile) {
            localFileUrl = URL.createObjectURL(selectedFile);
            fileName = selectedFile.name;
            fileType = selectedFile.type;
        }

        const newMessage = {
            sender: currentUser,
            text: textValue,
            fileUrl: localFileUrl,
            fileName: fileName,
            fileType: fileType
        };

        setMessages([...messages, newMessage]);

        setTextValue("");
        setSelectedFile(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }
}

    return (
        <div className="mainDiv">
            <h1>SimpleChat</h1>

            {/* Screen area */}

            <div id="chat" className="textContainer">
                {messages.map((msg, index) => (
                <div key={index}>
                    {index === 0 && <p className="username">{msg.sender}</p>}
                    <div className="msgDiv">
                        
                        {msg.text && <p>{msg.text}</p>}
                        
                        {msg.fileUrl && (
                        <div>
                            {msg.fileType 
                            && msg.fileType.startsWith("image/") ? 
                            (
                                <img 
                                src={msg.fileUrl} 
                                alt="upload preview" 
                                className="fileImg" 
                                />
                            ) : (
                                <a 
                                href={msg.fileUrl} 
                                target="_blank" 
                                rel="noopener noreferrer">
                                    📄 {msg.fileName}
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