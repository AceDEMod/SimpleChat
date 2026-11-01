import "./stylesHeader/profile.css"
import "./stylesHeader/default.css"

import { mychats } from "./../Main/MockChats.js"

import { useState, useEffect } from "react"

export default function Profile ({currentUser, setPage}) {

    const activeChats = mychats.filter
        (chat => chat.name !== "empty chat").length

    function goBack () {
        setPage("main")
    }

    return (
        <div className="wrapper">
            <div className="header">
                <h1 className="pageName">My Profile</h1>
                <button 
                className="backB"
                onClick={goBack}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>User: {currentUser}</h1>

                <p className="myEl">Number of chats:<br/>  
                    {activeChats} / 5
                </p>
            </div>
        </div>
    )
}