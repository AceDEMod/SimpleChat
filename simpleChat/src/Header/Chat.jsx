import "./stylesHeader/default.css"
import "./stylesHeader/chat.css"

export default function Chat ({ setPage }) {

    // repeats in all header jsx files!
    // also the "header" div repeats!
    function goBack () {
        setPage("main")
    }
    
    return (
        <div className="wrapper">
            
            <div className="header">
                <h1 className="pageName">Chat settings</h1>
                <button 
                className="backB"
                onClick={goBack}
                >Back</button>
            </div>

            <div className="infoBox">
                <h1>Edit my chats:</h1>
            </div>

        </div>
    )
}