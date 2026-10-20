import TextBox from "./TextBox";
import ChatMenu from "./ChatMenu";

import "./mainpage.css"

export default function MainPage (props) {

    return (
        <div className="mainContainer">
            <ChatMenu/>
            
            <div className="textContainer">
                <TextBox/>
            </div>
            
        </div>
    )
    
}