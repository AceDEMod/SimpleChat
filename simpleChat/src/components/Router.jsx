// main pages
import FirstPage from "../Registration/FirstPage"
import MainPage from "../Main/MainPage"

// header pages
import Profile from "../Header/Profile";
import Friends from "../Header/Friends"
import Chat from "../Header/Chat";
import Settings from "../Header/Settings";

// hooks
import { useFetchChats } from '../hooks/fetchChats'; 
import { useMessageListener } from "../hooks/useMessageListner";
import { useFriendCode } from "../hooks/useFriendCode";
import { clearTheme } from "../jsFunctions/theme/clearTheme";

import { useState } from "react"
import { supabase } from "../supabaseClient";

export default function Router (props) {

    // first || main || profile || friends || chat || settings
    const [page,setPage] = useState("first");

    const [currentUser, setCurrentUser] = useState("nouser");
    const [currUserId, setCurrUserId] = useState(null);
    const [currentChat, setCurrentChat] = useState(null);

    const { chats, loading, refreshChats, markChatAsRead, setFirstLoad } = useFetchChats(currUserId);
    const { friendCode, regenerateFriendCode } = useFriendCode(currUserId);

    // starts the Realtime listener in the background
    const activeDatabaseId = chats.find((c) => c.id === currentChat)?.databaseId || null;
    useMessageListener(currUserId, refreshChats, markChatAsRead, activeDatabaseId);

    // reset user data == function
    async function resetParametersForLogout() {
        clearTheme()
        setCurrUserId(null)
        setCurrentUser("nouser")
        setFirstLoad(true)
        await supabase.auth.signOut();
    }
    
    //===========================================
    // Website "Pages"

    if (page === "main") {
        return <MainPage 
        setPage={setPage} 
        currentUser={currentUser}
        mychats={chats}
        currUserId={currUserId}
        refreshChats={refreshChats}
        markChatAsRead={markChatAsRead}
        currentChat={currentChat}
        setCurrentChat={setCurrentChat}
        />
    } else if (page === "first") {
        return <FirstPage 
        setPage={setPage} 
        setCurrentUser={setCurrentUser}
        setCurrUserId={setCurrUserId}
        />
    } else if (page === "profile") {
        return <Profile
        currentUser={currentUser}
        friendCode={friendCode}
        setPage={setPage}
        mychats={chats}
        regenerateFriendCode={regenerateFriendCode}
        />
    } else if (page === "friends") {
        return <Friends
        setPage={setPage}
        currUserId={currUserId}
        mychats={chats}
        refreshChats={refreshChats}
        />
    } else if (page === "chat") {
        return <Chat
        setPage={setPage}
        mychats={chats}
        refreshChats={refreshChats}
        />
    } else if (page === "settings") {
        return <Settings
        setPage={setPage}
        resetParametersForLogout={resetParametersForLogout}
        mychats={chats}
        currUserId={currUserId}
        />
    } else {
        setPage("first")
    }
}