import "./stylesHeader/default.css"
import "./stylesHeader/settings.css"
import goBackFun from "./backFun.js"

export default function Settings ({ setPage }) {
    
    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Settings</h1>
                <button 
                className="backB"
                onClick={() => {goBackFun(setPage)}}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>Edit profile here!</h1>

                <button 
                className="logOut"
                onClick={() => {setPage("first")}}
                >Log Out!</button>
            
            </div>

        </div>
    )
}