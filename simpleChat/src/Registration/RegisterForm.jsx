import "./sizings.css"
import { useRef } from 'react';
import { supabase } from "../supabaseClient"

export default function RegisterForm ({ setPage }) {

    const user = useRef(null);
    const pass = useRef(null);
    const email = useRef(null);
    
    //==================================

    async function Authenticate(e) {
        e.preventDefault();        
        const userVal = user.current.value.trim();
        const passVal = pass.current.value;
        const emailVal = email.current.value.trim();
        
        // Validation of data: ====================

        // no empty inputs or short inputs
        if (!userVal || !passVal || !emailVal) {
            alert("Please fill in all the fields!")
            return
        }

        if (userVal.length > 20) {
            alert("Username too long! Max length 20!")
            return
        }

        if (emailVal.length > 50) {
            alert("Email too long! Max length 50!")
            return
        }

        if (passVal.length > 40) {
            alert("Password too long! Max length 40!")
            return
        }

        // is username taken -----
        const { data: existingUser, error: userCheckError } = await supabase
        .from('username_lookup') 
        .select('username')
        .eq('username', userVal)
        .maybeSingle();

        // database error
        if (userCheckError) {
            alert("Database Error: "+ userCheckError);
            return;
        }

        // existig user found
        if (existingUser) {
            alert("Username is already taken. Please choose another one.");
            return;
        }
        // -------------------------

         // validate password (min 8 chars, 1 uppercase, 1 special character)
        const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>_\-\\[\]\/~`+=;']).{8,}$/;
        if (!passwordRegex.test(passVal)) {
            alert("Password must contain 8 characters, one uppercase letter and one special sign!");
            return;
        }

        // validate email  
        if (!emailVal.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }
       
        //==============================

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
            alert("Registration failed, try again later!");
        } else {
            alert("Registered sucessfully!\nYou can now log in!"); 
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