import "./sizings.css"
import { useRef } from 'react';
import { supabase } from "../supabaseClient";

export default function LoginForm ({ setPage, setCurrentUser, setCurrUserId }) {
    
    //==================================
    const user = useRef(null);
    const pass = useRef(null);

    async function Authenticate(e) {
        e.preventDefault();
        const usernameVal = user.current.value;
        const passVal = pass.current.value;

        const { data: userData, error: lookupError } = await supabase
            .from('username_lookup')
            .select('email, id')
            .eq('username', usernameVal)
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
            //console.log("Login error:", error.message);
            alert("Invalid Information");
        } else {
            //console.log("Logged in successfully as:", usernameVal);
            setCurrentUser(usernameVal)
            setCurrUserId(userData.id)
            setPage("main"); // my router
        }
    }
    //==================================

    return (
        <form className="form" onSubmit={Authenticate}>
            <h2>Log In</h2>
            <input className="input" type="text" ref={user} placeholder="Username"/>
            <input className="input" type="password" ref={pass} placeholder="Password"/>
            <button className="form-button" type="submit">Submit</button>
        </form>
    )
}