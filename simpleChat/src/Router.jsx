import FirstPage from "./Registration/FirstPage"
import MainPage from "./Main/MainPage"

import Profile from "./Header/Profile";
import Friends from "./Header/Friends"
import Chat from "./Header/Chat";
import Settings from "./Header/Settings";

import { mychats } from "./Main/MockChats"; 
import { useState } from "react"

export default function Router (props) {

    // first || main || profile || friends || chat || settings
    const [page,setPage] = useState("first");
    const [currentUser, setCurrentUser] = useState("nouser");
    const [currUserId, setCurrUserId] = useState(null)

    

    if (page === "main") {
        return <MainPage 
        setPage={setPage} 
        currentUser={currentUser}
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
        currUserId={currUserId}
        setPage={setPage}
        />
    } else if (page === "friends") {
        return <Friends
        setPage={setPage}
        />
    } else if (page === "chat") {
        return <Chat
        setPage={setPage}
        />
    } else if (page === "settings") {
        return <Settings
        setPage={setPage}
        />
    } else {
        setPage("main")
    }
}