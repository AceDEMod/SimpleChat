import { supabase } from "../../supabaseClient.js";

export default async function removeFriend(selectedChat, refreshChats) {

    const { error } = await supabase
        .from("chats")
        .delete()
        .eq("id", selectedChat.databaseId);

    if (error) {
        console.error("Failed to remove chat:", error.message);
        alert("Error removing friend!");
        return;
    }

    if (refreshChats) {
        await refreshChats();
    }
}