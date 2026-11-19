import "./stylesHeader/default.css"
import "./stylesHeader/settings.css"
import goBackFun from "./backFun.js"

export default function Settings ({ setPage, resetParametersForLogout }) {
    
    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Settings</h1>
                <button 
                className="backB"
                onClick={() => {goBackFun(setPage), resetParametersForLogout}}
                >Back</button>
            </div>

            <div className="infoBox">

                <button 
                className="logOut"
                onClick={() => {setPage("first")}}
                >Log Out!</button>
            
            </div>

        </div>
    )
}