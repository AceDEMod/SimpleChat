import "./stylesHeader/profile.css"
import "./stylesHeader/default.css"
import goBackFun from "./backFun.js"

import { useState, useEffect } from "react"

export default function Profile ({currentUser, setPage, friendCode, 
    mychats, regenerateFriendCode}) {

    const activeChats = mychats.filter
        (chat => chat.name !== "empty").length

    return (
        <div className="wrapper">
            <div className="header">
                <h1 className="pageName">My Profile</h1>
                <button 
                className="backB"
                onClick={() => {goBackFun(setPage)}}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>User: {currentUser}</h1>

                <p className="myEl">Number of chats:<br/>  
                    {activeChats} / 5
                </p>
                <br/>
                <p className="myEl">My Friend Code:<br/>  
                    {friendCode}
                </p>

                <button
                className="newCode"
                onClick={() => {regenerateFriendCode()}}
                >Get New Friend Code!</button>
            </div>
        </div>
    )
}