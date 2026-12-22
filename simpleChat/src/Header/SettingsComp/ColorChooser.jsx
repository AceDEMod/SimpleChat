import { useState, useEffect } from "react";
import SwatchRow from "../../components/SwatchRow.jsx";

const DEFAULT_THEME = {
  myMsg: "bisque",
  otherMsg: "cadetblue",
  chatBg: "rgb(226, 235, 252)",
};

const COLOR_OPTIONS = {
  myMsg: ["bisque","red", "green", "blue", "#ed00f9", "#0be9f5"],
  otherMsg: ["cadetblue","red", "green", "blue", "#ed00f9", "#0be9f5"],
  chatBg: ["rgb(226, 235, 252)", "#d1d5db", "#e6d8c3", "#c8e6c9", "#e1d5f5", "#fae1bd"],
};

export default function ColorChooser() {

    // The theme ====
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem("chat-theme");
        return saved ? JSON.parse(saved) : DEFAULT_THEME;
     });

    // Sync changes to :root 
    useEffect(() => {
        const root = document.documentElement;
        root.style.setProperty("--my-msg-bg", theme.myMsg);
        root.style.setProperty("--other-msg-bg", theme.otherMsg);
        root.style.setProperty("--chat-bg", theme.chatBg);

        localStorage.setItem("chat-theme", JSON.stringify(theme));
    }, [theme]);

    const updateColor = (key, color) => {
        setTheme((prev) => ({ ...prev, [key]: color }));
    };

    const resetTheme = () => {
        setTheme(DEFAULT_THEME);
    };

    // ====================

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <SwatchRow
            label="My Messages"
            colors={COLOR_OPTIONS.myMsg}
            selected={theme.myMsg}
            onSelect={(color) => updateColor("myMsg", color)}
        />

        <SwatchRow
            label="Other Person's Messages"
            colors={COLOR_OPTIONS.otherMsg}
            selected={theme.otherMsg}
            onSelect={(color) => updateColor("otherMsg", color)}
        />

        <SwatchRow
            label="Chat Background"
            colors={COLOR_OPTIONS.chatBg}
            selected={theme.chatBg}
            onSelect={(color) => updateColor("chatBg", color)}
        />

        <div>
            <button
            type="button"
            onClick={resetTheme}className="changeButton"

            style={{
                padding: "6px 12px",
                cursor: "pointer",
                borderRadius: "6px",
            }}
            >
            Reset to Defaults
            </button>
        </div>
        </div>
    );
}

