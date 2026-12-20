import "./sizings.css"
import { useRef, useState } from 'react';
import Authenticate from "../jsFunctions/registerUser";

export default function RegisterForm () {

    const user = useRef(null);
    const pass = useRef(null);
    const email = useRef(null);

    const [isPressed, setIsPressed] = useState(false);

    return (
        <form className="form" onSubmit={(e) => {Authenticate(e, user, pass, email, isPressed, setIsPressed)}}>
            <h2>Register</h2>
            <input className="input" type="text" ref={user} placeholder="Username"/>
            <input className="input" type="password" ref={pass} placeholder="Password"/>
            <input className="input" type="email" ref={email} placeholder="Email"/>
            <button className="form-button" type="submit" disabled={isPressed}>Register</button>
        </form>
    )
}