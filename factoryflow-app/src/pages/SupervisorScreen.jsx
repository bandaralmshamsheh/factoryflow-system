import { useState, useContext } from "react";
import { ProductionContext } from "../contexts/ProductionContext";
import productionLines from "../data/productionLines";

function SupervisorScreen() {
  const { addEntry } = useContext(ProductionContext);

  const [line, setLine] = useState(productionLines[0].name);
  const [hour, setHour] = useState("");
  const [pieces, setPieces] = useState("");
  const [message, setMessage] = useState("");

  const handleSave = async () => {
    if (!line || !hour || !pieces) {
      setMessage("Please fill all fields");
      return;
    }

    await addEntry({
      line,
      hour,
      pieces: Number(pieces),
      createdAt: Date.now(),
    });

    setHour("");
    setPieces("");

    setMessage("Production saved successfully ✅");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <>
      <h1>Production Entry</h1>

      <h2>Knitting World Garments Factory</h2>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        {message && (
          <div
            style={{
              background: "#16a34a",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "15px",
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
            <option key={lineItem.id} value={lineItem.name}>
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

        <button
          onClick={handleSave}
          style={{
            width: "100%",
            padding: "14px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          Save Production
        </button>
      </div>
    </>
  );
}

export default SupervisorScreen;
