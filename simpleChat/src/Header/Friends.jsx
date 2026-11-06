import "./stylesHeader/friends.css"
import "./stylesHeader/default.css"
import "./backFun.js"
import goBackFun from "./backFun.js"

import { mychats} from "./../Main/MockChats.js"

export default function Friends ({ setPage }) {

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
                    className="myElem">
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
                        ></input>
                        <br/>
                        <label className="friendForm-label">His Friend Code:</label>
                        <input 
                        type="text"
                        className="friendForm-input"
                        ></input>
                    </form>
                </div>
            </div>

        </div>
    )
}