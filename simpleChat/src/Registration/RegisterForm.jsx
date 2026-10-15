import "./sizings.css"
import { useRef } from 'react';

export default function RegisterForm ({ setPage }) {

    //==================================
    // pass and user : admin, email: admin@gmail.com
    // this is simulation for api
    const user = useRef(null);
    const pass = useRef(null);
    const email = useRef(null);
    
    function Authenticate(e) {
        e.preventDefault();        
        var userVal = user.current.value;
        var passVal = pass.current.value;
        var emailVal = email.current.value;
    
        if (userVal === "admin" && passVal === "admin" && emailVal === "admin@gmail.com") {
            console.log("Logging in...")
            setPage("main");
        } else {
            console.log("Wrong username or password")
        }
            
    }
    //==================================

    return (
        <form className="form" onSubmit={Authenticate}>
            <h2>Register</h2>
            <input className="input" type="text" ref={user} placeholder="Username"/>
            <input className="input" type="password" ref={pass} placeholder="Password"/>
            <input className="input" type="email" ref={email} placeholder="Email"/>
            <button className="form-button" type="submit">Submit</button>
        </form>
    )
}