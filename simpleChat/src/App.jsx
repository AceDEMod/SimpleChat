import FirstPage from "./FirstPage"
import MainPage from "./MainPage"

import { useState } from "react"

export default function App (props) {

    // first || main
    const [page,setPage] = useState("first");

    if (page === "main") {
        return <MainPage setPage={setPage} />
    } else {
        return <FirstPage setPage={setPage} />
    }
}