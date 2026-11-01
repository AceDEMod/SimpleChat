import "./stylesHeader/friends.css"
import "./stylesHeader/default.css"

import { mychats} from "./../Main/MockChats.js"

export default function Friends ({ setPage }) {

    // repeats in all header jsx files!
    // also the "header" div repeats!
    function goBack () {
        setPage("main")
    }
    
    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Friends</h1>
                <button 
                className="backB"
                onClick={goBack}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>My friends</h1>

                <div className="friends">
                {mychats.map((chat, index) => (
                    chat.name !== "empty chat" ? (
        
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
            </div>

        </div>
    )
}