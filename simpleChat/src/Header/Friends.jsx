import "./stylesHeader/friends.css"
import "./stylesHeader/default.css"
import "./backFun.js"
import goBackFun from "./backFun.js"

//import { mychats } from "./../Main/MockChats.js" // for testing

import { useState, useRef } from "react"
import { addByFriendCode } from "../hooks/addByFriendCode.js"; 

// chats and refreshChats not implemented =========== !!!
export default function Friends ({ setPage, currUserId, chats, refreshChats, mychats }) {

    const usernameRef = useRef(null);
    const codeRef = useRef(null);
    const [errorMsg, setErrorMsg] = useState("");

    const handleAddFriend = async (e) => {
        if (e) e.preventDefault();
        setErrorMsg("");

        const username = usernameRef.current?.value.trim();
        const friendCode = codeRef.current?.value.trim();

        // if wrong input
        if (!username || !friendCode) { 
        setErrorMsg("Please enter both username and friend code.");
        alert("Wrong Username of Friend Code!"); 
        return;
        }

        const result = await addByFriendCode(currUserId, username.trim(), friendCode.trim());

        if (result.success) {
            // Reset inputs after adding
            if (usernameRef.current) usernameRef.current.value = "";
            if (codeRef.current) codeRef.current.value = "";
            alert("result.success has fired, yay!?")

            // if (refreshChats) {
            //     await refreshChats();
            // }
            } 
        else {
            setErrorMsg(result.error);
            alert("Server Error")
        }
    };

    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Friends</h1>
                <button 
                className="backB"
                onClick={() => {goBackFun(setPage)}}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>My friends</h1>

                <div className="friends">
                {mychats.map((chat, index) => (
                    chat.name !== "empty" ? (
        
                    <div key={chat.id} 
                    className="myElem">
                        <p>{chat.name}</p>
                    </div>
                    ) : (
                    <button key={chat.id} 
                    className="myElem"
                    onClick={handleAddFriend}
                    >
                        + add friend
                    </button>
                    )
                ))}
                </div>

                <div>
                    <form className="friendForm">
                        <label className="friendForm-label">Friend's Username:</label>
                        <input 
                        type="text"
                        className="friendForm-input"
                        ref={usernameRef}
                        ></input>
                        <br/>
                        <label className="friendForm-label">His Friend Code:</label>
                        <input 
                        type="text"
                        className="friendForm-input"
                        ref={codeRef}
                        ></input>
                    </form>
                </div>
            </div>

        </div>
    )
}