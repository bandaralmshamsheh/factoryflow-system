import { useState, useContext } from "react";
import { ProductionContext } from "../contexts/ProductionContext";
import productionLines from "../data/productionLines";

function SupervisorScreen() {
  const { addEntry } = useContext(ProductionContext);

  const [line, setLine] = useState(productionLines[0].name);
  const [hour, setHour] = useState("");
  const [pieces, setPieces] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!line || !hour || !pieces) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      setSaving(true);

      await addEntry({
        line,
        hour,
        pieces: Number(pieces),
        notes,
        createdAt: Date.now(),
      });

      setHour("");
      setPieces("");
      setNotes("");

      setMessage("Production saved successfully ✅");

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      setMessage("Failed to save production ❌");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h1>Production Entry</h1>

      <h2>Knitting World Garments Factory</h2>

      <div
        style={{
          background: "#1e293b",
          padding: "24px",
          borderRadius: "16px",
          marginTop: "20px",
          maxWidth: "700px",
        }}
      >
        {message && (
          <div
            style={{
              background: message.includes("✅")
                ? "#16a34a"
                : "#dc2626",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "15px",
              color: "#fff",
            }}
          >
            {message}
          </div>
        )}

        <label>Production Line</label>

        <select
          value={line}
          onChange={(e) => setLine(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "5px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          {productionLines.map((lineItem) => (
            <option
              key={lineItem.id}
              value={lineItem.name}
            >
              {lineItem.name}
            </option>
          ))}
        </select>

        <label>Hour</label>

        <input
          type="time"
          value={hour}
          onChange={(e) => setHour(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "5px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        />

        <label>Pieces Produced</label>

        <input
          type="number"
          placeholder="Enter quantity"
          value={pieces}
          onChange={(e) => setPieces(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "5px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        />

        <label>Notes</label>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes"
          rows={3}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "5px",
            marginBottom: "15px",
            borderRadius: "8px",
            resize: "vertical",
          }}
        />

        <button
          onClick={handleSave}
          disabled={saving}
          style={{
            width: "100%",
            padding: "14px",
            background: saving
              ? "#64748b"
              : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {saving
            ? "Saving..."
            : "Save Production"}
        </button>
      </div>
    </>
  );
}

export default SupervisorScreen;
