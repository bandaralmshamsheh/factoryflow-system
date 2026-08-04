function Navigation({ screen, setScreen }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
      }}
    >
      <button
        onClick={() => setScreen("manager")}
        style={{
          background:
            screen === "manager"
              ? "#2563eb"
              : "#334155",
          color: "white",
          border: "none",
          padding: "14px 22px",
          borderRadius: "12px",
          fontWeight: "600",
          cursor: "pointer",
          transition: "0.2s",
        }}
      >
        📊 Manager Dashboard
      </button>

      <button
        onClick={() => setScreen("supervisor")}
        style={{
          background:
            screen === "supervisor"
              ? "#16a34a"
              : "#334155",
          color: "white",
          border: "none",
          padding: "14px 22px",
          borderRadius: "12px",
          fontWeight: "600",
          cursor: "pointer",
          transition: "0.2s",
        }}
      >
        ➕ Production Entry
      </button>
    </div>
  );
}

export default Navigation;
