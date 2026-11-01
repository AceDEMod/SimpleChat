import "./stylesHeader/default.css"
import "./stylesHeader/settings.css"

export default function Settings ({ setPage }) {

    // repeats in all header jsx files!
    // also the "header" div repeats!
    function goBack () {
        setPage("main")
    }
    
    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Settings</h1>
                <button 
                className="backB"
                onClick={goBack}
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