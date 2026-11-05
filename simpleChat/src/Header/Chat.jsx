import "./stylesHeader/default.css"
import "./stylesHeader/chat.css"
import goBackFun from "./backFun.js"

export default function Chat ({ setPage }) {
    
    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Chat settings</h1>
                <button 
                className="backB"
                onClick={() => {goBackFun(setPage)}}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>Edit my chats:</h1>
            </div>

        </div>
    )
}