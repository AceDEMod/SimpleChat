import "./stylesHeader/profile.css"
import "./stylesHeader/default.css"
import goBackFun from "./backFun.js"
import { supabase } from "./../supabaseClient"

import { mychats } from "./../Main/MockChats.js"

import { useState, useEffect } from "react"

export default function Profile ({currentUser, currUserId, setPage}) {

    const activeChats = mychats.filter
        (chat => chat.name !== "empty chat").length

    const [friendCode, setFriendCode] = useState("Loading...");

    // Fetch friend code on mount / when currUserId changes
    useEffect(() => {
        const getMyFriendCode = async () => {
            if (!currUserId) {
                console.log("no user id")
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
            </div>
        </div>
    )
}