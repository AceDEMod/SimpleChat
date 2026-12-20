import { supabase } from "../supabaseClient";

export default async function enterAction({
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
}) 

{
    const hasText = textValue.trim() !== "";
    const hasFile = selectedFile !== null;

    // no input if no chat
    if (currentChat == null || chatName === "empty") {
        setTextValue("");
        setSelectedFile(null);
        alert("Please select a non empty chat!");
        return;
    }

    if ((hasText && checkLen(textValue, setTextValue)) || hasFile) {
        const activeChat = mychats.find((chat) => chat.id === currentChat);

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

        // 1. Update UI right away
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

        // 2. Upload file to Supabase Storage if present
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

        // 3. Send message to Supabase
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

        // 4. Reload chats
        if (refreshChats) {
            await refreshChats();
        }
    }
}

function checkLen(textValue, setTextValue) {
    if (textValue.length <= 300) {
        return true;
    } else {
        setTextValue("");
        console.log("Input too big!");
        return false;
    }
}