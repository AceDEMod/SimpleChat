import { useState, useEffect } from "react";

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

    // Sync changes to :root CSS variables and localStorage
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

// ==============
function SwatchRow({ label, colors, selected, onSelect }) {
  return (
    <div>
      <p style={{ marginBottom: "8px", fontWeight: "500" }}>{label}</p>
      <div style={{ display: "flex", gap: "10px" }}>
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onSelect(color)}
            aria-label={`Select ${color} for ${label}`}
            style={{
              backgroundColor: color,
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              cursor: "pointer",
              border: selected === color ? "3px solid #ffffff" : "2px solid transparent",
              outline: selected === color ? "2px solid #000000" : "none",
              transition: "transform 0.1s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}