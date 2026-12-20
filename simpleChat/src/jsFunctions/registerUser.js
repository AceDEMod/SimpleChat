import { supabase } from "../supabaseClient"
import passCheck from "../jsFunctions/checkPasswordRequirement";

export default async function Authenticate(e, user, pass, email, isPressed, setIsPressed, ) {
        e.preventDefault();     
        if (isPressed) { return; }

        setIsPressed(true);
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
            .rpc('is_username_taken', { target_username: userVal });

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

        // does password meet requirements
        if (!passCheck(passVal))

        // validate email  
        if (!emailVal.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }
       
        //==============================

        try {
            const { data, error } = await supabase.auth.signUp({
            email: emailVal,
            password: passVal,
            options: {
                data: {
                username: userVal,
                },
            },
            });

            if (error) {
            alert("Registration failed, try again!");
            } else {
            alert("Registered successfully!\nYou can now log in!");
            }
        } catch (err) {
            console.log("Something went wrong. Please check your connection.");
        } finally {
            setIsPressed(false);
        }
    }