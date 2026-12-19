import "./sizings.css"
import { useRef, useState } from 'react';
import { supabase } from "../supabaseClient";

export default function LoginForm ({ setPage, setCurrentUser, setCurrUserId }) {
    
    //==================================
    const user = useRef(null);
    const pass = useRef(null);

    const [isPressed, setIsPressed] = useState(false);

    async function Authenticate(e) {
        e.preventDefault();
        if (isPressed) { return; }

        setIsPressed(true);
        const usernameVal = user.current.value;
        const passVal = pass.current.value;

        try {
            const { data: userData, error: lookupError } = await supabase
                .rpc('get_login_info_by_username', { target_username: usernameVal })
                .maybeSingle();

            if (lookupError || !userData) {
                alert("User not found!");
                return;
            }

            const { data, error } = await supabase.auth.signInWithPassword({
                email: userData.email,
                password: passVal,
            });

            if (error) {
                alert("Invalid Information");
            } else {
                setCurrentUser(usernameVal)
                setCurrUserId(userData.id)
                setPage("main"); // my router
            }
        } catch (err) {
            console.log("Something went wrong. Please check your connection.");
        } finally {
            setIsPressed(false);
        }
        
    }
    //==================================

    return (
        <form className="form" onSubmit={Authenticate}>
            <h2>Log In</h2>
            <input className="input" type="text" ref={user} placeholder="Username"/>
            <input className="input" type="password" ref={pass} placeholder="Password"/>
            <button className="form-button" type="submit" disabled={isPressed}>Log in</button>
        </form>
    )
}