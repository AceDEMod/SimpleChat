import "./stylesHeader/friends.css"
import "./stylesHeader/default.css"
import goBackFun from "../jsFunctions/backFun.js"
import  addByFriendCode  from "../jsFunctions/friend/addByFriendCode.js"; 

import { useRef } from "react"

export default function Friends ({ setPage, currUserId,
     mychats, refreshChats }) {

    const usernameRef = useRef(null);
    const codeRef = useRef(null);

    const handleAddFriend = async (e) => {
        if (e) e.preventDefault();

        const username = usernameRef.current?.value.trim();
        const friendCode = codeRef.current?.value.trim();

        // if wrong input
        if (!username || !friendCode) { 
        alert("Wrong Username of Friend Code!"); 
        return;
        }

        const result = await addByFriendCode(currUserId, username.trim(), friendCode.trim());

        // friend added
        if (result.success) {
            // Reset inputs after adding
            if (usernameRef.current) usernameRef.current.value = "";
            if (codeRef.current) codeRef.current.value = "";
            alert("Friend Added")

            if (refreshChats) {
                await refreshChats();
            }
        } 
        else {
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