import "./sizings.css"
import { useRef } from 'react';

export default function LoginForm (props) {

    const user = useRef(null);
    const pass = useRef(null);

    function Authenticate(e) {
        e.preventDefault();        
        var userVal = user.current.value;
        var passVal = pass.current.value;

        if (userVal === "admin" && passVal === "admin") {
            console.log("Logging in...")
        } else {
            console.log("Wrong username or password")
        }
        
    }

    return (
        <form className="form" onSubmit={Authenticate}>
            <h2>Log In</h2>
            <input className="input" type="text" ref={user} placeholder="Username"/>
            <input className="input" type="password" ref={pass} placeholder="Password"/>
            <button className="form-button" type="submit">Submit</button>
        </form>
    )
}