// main pages
import FirstPage from "./Registration/FirstPage"
import MainPage from "./Main/MainPage"

// header pages
import Profile from "./Header/Profile";
import Friends from "./Header/Friends"
import Chat from "./Header/Chat";
import Settings from "./Header/Settings";

import { useFetchChats } from './hooks/fetchChats'; // the real deal
import { useMessageListener } from "./hooks/useMessageListner";

import { useState, useEffect } from "react"

import { supabase } from "./supabaseClient"

export default function Router (props) {

    // first || main || profile || friends || chat || settings
    const [page,setPage] = useState("first");

    const [currentUser, setCurrentUser] = useState("nouser");
    const [currUserId, setCurrUserId] = useState(null)
    const [friendCode, setFriendCode] = useState("Loading...");

    //==============================================
    // Initialize your hook to fetch active chats and handle the 5-slot structure
    const { chats, loading, refreshChats } = useFetchChats(currUserId);

    // Starts the Realtime listener in the background
    useMessageListener(currUserId, refreshChats);
    //==============================================

    //reset data for log in
    function resetParametersForLogout() {
        // reset user data
        setCurrUserId(null)
        setCurrentUser("nouser")
        setFriendCode("Loading ...")
    }

    //==============================================
    // Fetch friend code on mount / when currUserId changes
        useEffect(() => {
            const getMyFriendCode = async () => {
                if (!currUserId) {
                    return
                }
    
                const { data, error } = await supabase
                    .from('user_codes')
                    .select('friend_code')
                    .eq('user_id', currUserId)
                    .single();
    
                if (error) {
                    setFriendCode("Error fetching friend code!");
                } else {
                    setFriendCode(data.friend_code);
                }
            };
    
            getMyFriendCode();
        }, [currUserId]);
    
    //===========================================

    if (page === "main") {
        return <MainPage 
        setPage={setPage} 
        currentUser={currentUser}
        mychats={chats}
        currUserId={currUserId}
        refreshChats={refreshChats}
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
        />
    } else {
        setPage("main")
    }
}