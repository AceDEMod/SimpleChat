import "./mainCustom.css"
import { useState, useEffect } from "react";

export default function MainPage (props) {

    // for testing
    var user = "Aleksandar";

    const [textValue, setTextValue] = useState("");
    const [messages, setMessages] = useState([]);

    function checkLen() {
        if (textValue.length <= 300) {
            return true;
        } else {
            setTextValue("");
            console.log("Input too big!");
            return false;
        }
    }

    function enterAction() {
        if (checkLen() && textValue.trim() !== "") {
            setMessages([...messages, textValue]);
            setTextValue("");
        }
    }

    return (
        <div className="mainDiv">
            <h1>SimpleChat</h1>

            <div id="chat" className="textContainer">
                {messages.map((msg, index) => (
                <div key={index}>
                    {index === 0 && <p className="username">{user}</p>}
                    <div className="msgDiv">{msg}</div>
                </div>
                ))}
            </div>

            <div className="inputArea"> 

                <textarea 
                className="chatBox" 
                placeholder="Type your message here..."
                spellCheck="false"
                id="textArea"
                value={textValue}

                onChange={(e) => setTextValue(e.target.value)}

                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    enterAction();     
        }
    }}
                />

                <button className="enterB" onClick={enterAction}>Enter</button>

            </div>
        </div>
    )
}