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
    const { chats, loading, refreshChats } = useFetchChats(currUserId);

    // starts the Realtime listener in the background
    useMessageListener(currUserId, refreshChats);
    //==============================================

    // reset user data
    function resetParametersForLogout() {
        setCurrUserId(null)
        setCurrentUser("nouser")
        setFriendCode("Loading ...")
    }

    //==============================================
    // fetch friend code on mount / when currUserId changes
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

        // Generate a new friend code ---------------

        async function regenerateFriendCode() {
         
            const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();

            const { data, error } = await supabase
                .from("user_codes")
                .update({ friend_code: newCode })
                .eq("user_id", currUserId)
                .select("friend_code")
                .single();

            if (error) {
                alert("Failed to update friend code!");
            } else {
                alert("New Friend Code Generated!")
                setFriendCode(data.friend_code);
            }
        }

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
        />
    } else {
        setPage("main")
    }
}