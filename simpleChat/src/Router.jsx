import FirstPage from "./Registration/FirstPage"
import MainPage from "./Main/MainPage"

import { useState } from "react"

export default function Router (props) {

    // first || main
    const [page,setPage] = useState("first");
    const [currentUser, setCurrentUser] = useState("nouser");

    if (page === "main") {
        return <MainPage 
        setPage={setPage} 
        currentUser={currentUser}
        />
    } else {
        return <FirstPage 
        setPage={setPage} 
        setCurrentUser={setCurrentUser}
        />
    }
}