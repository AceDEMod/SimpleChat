import FirstPage from "./Registration/FirstPage"
import MainPage from "./Main/MainPage"

import { useState } from "react"

export default function Router (props) {

    // first || main
    const [page,setPage] = useState("first");

    if (page === "main") {
        return <MainPage setPage={setPage} />
    } else {
        return <FirstPage setPage={setPage} />
    }
}