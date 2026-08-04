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
        }}
      >
        📊 Dashboard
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
        }}
      >
        ➕ Production
      </button>

      <button
        onClick={() => setScreen("reports")}
        style={{
          background:
            screen === "reports"
              ? "#f59e0b"
              : "#334155",
          color: "white",
          border: "none",
          padding: "14px 22px",
          borderRadius: "12px",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        📄 Reports
      </button>
    </div>
  );
}

export default Navigation;
