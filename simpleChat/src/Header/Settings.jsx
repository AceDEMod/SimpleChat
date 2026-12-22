import { useRef, useState } from "react";
import "./stylesHeader/default.css";
import "./stylesHeader/settings.css";
import ColorChooser from "./SettingsComp/ColorChooser.jsx";
import DeleteAccount from "./SettingsComp/DeleteAccount.jsx";

import goBackFun from "../jsFunctions/backFun.js"
import { resetPassword } from "../jsFunctions/password/resetPassword.js";

export default function Settings({ setPage, resetParametersForLogout, mychats, currUserId }) {
    const currentPass = useRef(null);
    const newPass = useRef(null);
    const repeatPass = useRef(null);
    const [isUpdating, setIsUpdating] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        if (isUpdating) return;

        setIsUpdating(true);
        try {
            await resetPassword(e, currentPass, newPass, repeatPass);
        } finally {
            setIsUpdating(false);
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
                        <form className="resetForm" 
                        onSubmit={handleSubmit}>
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
                        <ColorChooser 
                        userId={currUserId}
                        />
                    </div>
                    
                    <div>
                        <DeleteAccount 
                        mychats={mychats}
                        setPage={setPage}
                        resetParametersForLogout={resetParametersForLogout}
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}