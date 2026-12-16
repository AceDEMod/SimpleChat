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
        if (window.innerWidth <= 768) return;
        messagesEndRef.current?.scrollIntoView({ behavior: 
            "smooth" });
    };

    useEffect(() => {  
        scrollToBottom();
    }, [messages]);

    // --------------------

    function checkLen() {
        // temporarely 150 original
        
        if (textValue.length <= 15000) {
            return true;
        } else {
            //delete first message
            setTextValue("");
            console.log("Input too big!");
            return false;
        }
    }

    // ===================================

    // enter message function:
    async function enterAction() {
    const hasText = textValue.trim() !== "";
    const hasFile = selectedFile !== null;

    // no input if no chat ========
    if (currentChat == null || chatName === "empty") {
        setTextValue("");
        setSelectedFile(null);
        alert("Please select a non empty chat!");
        return;
    }
    //-----------------------

    if ((hasText && checkLen()) || hasFile) {
        // get current chat database Id:
        const activeChat = mychats.find((chat) => chat.id === currentChat);

        // safety guard
        if (!activeChat || !activeChat.databaseId) {
        alert("Invalid chat selected!");
        return;
        }

        const fileToUpload = selectedFile;
        const messageContent = textValue;
        const localFileUrl = fileToUpload ? URL.createObjectURL(fileToUpload) : null;
        
        let fileType = null;
        if (fileToUpload) {
            if (fileToUpload.type.startsWith("image/")) fileType = "image";
            else if (fileToUpload.type.startsWith("video/")) fileType = "video";
            else if (fileToUpload.type.startsWith("audio/")) fileType = "audio";
            else fileType = "file";
        }

        // 1. Update UI right away (locally using temporary blob URL!)
        const optimisticMessage = {
        chat_id: activeChat.databaseId,
        sender_id: currUserId,
        content: messageContent,
        media_url: localFileUrl,
        media_type: fileType,
        };

        setMessages((prev) => [...prev, optimisticMessage]);
        setTextValue("");
        setSelectedFile(null);

        if (fileInputRef.current) {
        fileInputRef.current.value = "";
        }

        // 2. If there is a file, upload it to Supabase Storage first
        let uploadedMediaUrl = null;

        if (fileToUpload) {
        const fileExt = fileToUpload.name.split(".").pop();
        const safeName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
        const filePath = `${activeChat.databaseId}/${safeName}`;

        const { error: uploadError } = await supabase.storage
            .from("chat-attachments")
            .upload(filePath, fileToUpload);

        if (uploadError) {
            console.error("Error uploading file:", uploadError.message);
            alert("Failed to upload file: " + uploadError.message);
            return;
        }

        const { data: urlData } = supabase.storage
            .from("chat-attachments")
            .getPublicUrl(filePath);

        uploadedMediaUrl = urlData.publicUrl;
        }

        // 3. Send message to Supabase with the real bucket URL
        const { error } = await supabase.from("messages").insert([
        {
            chat_id: activeChat.databaseId,
            sender_id: currUserId,
            content: messageContent,
            media_url: uploadedMediaUrl,
            media_type: fileType,
        },
        ]);

        if (error) {
        console.error("Error sending message:", error.message);
        alert("Failed to send message: " + error.message);
        return;
        }

        // 4. Reload chats (replaces the blob URL with the permanent Supabase URL)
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
                enterAction();     
                }
            }}
            />

            <div className="areaB">
                <button className="enterB" onClick={enterAction}>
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