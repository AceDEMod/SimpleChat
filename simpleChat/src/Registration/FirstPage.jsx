import "./sizings.css"
import LoginForm from "./LoginForm.jsx"
import RegisterForm from "./RegisterForm.jsx";
import { useState } from 'react';

export default function FirstPage ( {setPage, setCurrentUser, setCurrUserId} ) {
    // funkcii tuka

    // "log" || "reg"
    const [choice, setChoice] = useState('log');

    // html tuka
    return (
        <div className="page-container">
            
            <h1>SimpleChat</h1>

            <div className="content-box">
                <button className="button-style"
                onClick={() => setChoice('log')}>Log In</button>

                <button className="button-style"
                onClick={() => setChoice('reg')}>Register</button>

                <div className="form-container">
                    {
                        choice==='log' ? (
                            <LoginForm 
                            setPage={setPage}
                            setCurrentUser={setCurrentUser}
                            setCurrUserId={setCurrUserId}
                            />
                        ) : (
                            <RegisterForm setPage={setPage}/>
                        )
                    }
                </div>
                
            </div>

        </div>
    )
}