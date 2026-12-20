export default function SwatchRow({ label, colors, selected, onSelect }) {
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