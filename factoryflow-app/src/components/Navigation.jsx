function Navigation({ screen, setScreen }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
      }}
    >
      <button
        onClick={() => setScreen("manager")}
        style={{
          background:
            screen === "manager" ? "#2563eb" : "#334155",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "8px",
        }}
      >
        Manager Dashboard
      </button>

      <button
        onClick={() => setScreen("supervisor")}
        style={{
          background:
            screen === "supervisor" ? "#16a34a" : "#334155",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "8px",
        }}
      >
        Production Entry
      </button>
    </div>
  );
}

export default Navigation;
