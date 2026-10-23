import "./sizings.css"
import { useRef } from 'react';
import { supabase } from "../supabaseClient"

export default function RegisterForm ({ setPage }) {

    //==================================
    const user = useRef(null);
    const pass = useRef(null);
    const email = useRef(null);
    
    async function Authenticate(e) {
        e.preventDefault();        
        const userVal = user.current.value;
        const passVal = pass.current.value;
        const emailVal = email.current.value;
    
        const { data, error } = await supabase.auth.signUp({
            email: emailVal,
            password: passVal,
            options: {
                data: {
                    username: userVal
                }
            }
        });

        if (error) {
            //console.log("Error registering: " + error.message);
            alert("Registration failed: " + error.message);
        } else {
            //console.log("User registered successfully!", data);
            alert("Registered sucessfully!\nYou can now log in!"); // my router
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