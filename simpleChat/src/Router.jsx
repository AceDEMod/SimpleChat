import FirstPage from "./Registration/FirstPage"
import MainPage from "./Main/MainPage"

import Profile from "./Header/Profile";
import Friends from "./Header/Friends"

import { useState } from "react"

export default function Router (props) {

    // first || main || profile || friends
    const [page,setPage] = useState("first");
    const [currentUser, setCurrentUser] = useState("nouser");

    if (page === "main") {
        return <MainPage 
        setPage={setPage} 
        currentUser={currentUser}
        />
    } else if (page === "first") {
        return <FirstPage 
        setPage={setPage} 
        setCurrentUser={setCurrentUser}
        />
    } else if (page === "profile") {
        return <Profile
        currentUser={currentUser}
        setPage={setPage}
        />
    } else if (page === "friends") {
        return <Friends
        setPage={setPage}
        />
    } else {
        setPage("main")
    }
}