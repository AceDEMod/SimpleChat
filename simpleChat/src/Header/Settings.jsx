import { useRef } from "react";
import "./stylesHeader/default.css";
import "./stylesHeader/settings.css";
import ColorChooser from "./ColorChooser.jsx";

import goBackFun from "./backFun.js";
import { supabase } from "../supabaseClient.js";

export default function Settings({ setPage, resetParametersForLogout }) {
    const currentPass = useRef(null);
    const newPass = useRef(null);
    const repeatPass = useRef(null);

    async function resetPassword(e) {
        e.preventDefault();

        const currentVal = currentPass.current.value;
        const newVal = newPass.current.value;
        const repeatVal = repeatPass.current.value;

        // check if the two new password fields match
        if (newVal !== repeatVal) {
            alert("New passwords do not match!");
            return;
        }

        // check if the new password meets requirements
        const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>_\-\\[\]\/~`+=;']).{8,}$/;
        if (!passwordRegex.test(newVal)) {
            alert("Password must contain 8 characters, one uppercase letter and one special sign!");
            return;
        }

        // get the currently logged-in user's email
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
            alert("Could not verify current user session.");
            return;
        }

        // verify the current password by attempting a sign-in
        const { error: verifyError } = await supabase.auth.signInWithPassword({
            email: user.email,
            password: currentVal,
        });

        if (verifyError) {
            alert("Current password is incorrect.");
            return;
        }

        // update new password
        const { error: updateError } = await supabase.auth.updateUser({
            password: newVal,
        });

        if (updateError) {
            alert("Failed to update password: " + updateError.message);
        } else {
            alert("Password updated successfully!");
            currentPass.current.value = "";
            newPass.current.value = "";
            repeatPass.current.value = "";
        }
    }

    return (
        <div className="wrapper">
            <div className="header">
                <h1 className="pageName">Settings</h1>
                <button
                    className="backB"
                    onClick={() => {
                        goBackFun(setPage);
                    }}
                >
                    Back
                </button>
            </div>

            <div className="infoBox">
                <button
                    className="logOut"
                    onClick={() => {
                        setPage("first");
                        resetParametersForLogout();
                    }}
                >
                    Log Out!
                </button>

                <div className="settingsMenu">
                    <div>
                        <h1 style={{ textAlign: "center" }}>Reset Password</h1>
                        <form className="resetForm" onSubmit={resetPassword}>
                            <label className="changeForm-label">Current Password:</label>
                            <input
                                ref={currentPass}
                                type="password"
                                className="changeForm-input"
                                required
                            />
                            <br />
                            <label className="changeForm-label">New Password:</label>
                            <input
                                ref={newPass}
                                type="password"
                                className="changeForm-input"
                                required
                            />
                            <br />
                            <label className="changeForm-label">Repeat New Password:</label>
                            <input
                                ref={repeatPass}
                                type="password"
                                className="changeForm-input"
                                required
                            />
                            <br />
                            <button type="submit" className="changeButton">
                                Change Password
                            </button>
                        </form>
                    </div>

                    <div>
                        <h1 style={{ textAlign: "center" }}>Appearance</h1>
                        <ColorChooser />
                    </div>
                </div>

            </div>
        </div>
    );
}