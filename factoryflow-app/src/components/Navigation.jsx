import LogoutButton from "./LogoutButton";

function Navigation({ screen, setScreen }) {
  const itemStyle = (active, color) => ({
    width: "100%",
    textAlign: "left",
    background: active ? color : "#1f2937",
    color: "white",
    border: "none",
    padding: "14px 16px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  });

  return (
    <div
      style={{
        background: "#111827",
        borderRadius: "20px",
        padding: "20px",
        marginBottom: "20px",
      }}
    >
      <h2
        style={{
          margin: 0,
          color: "#fff",
        }}
      >
        FactoryFlow
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginTop: "5px",
          marginBottom: "20px",
        }}
      >
        Production System
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <button
          onClick={() => setScreen("manager")}
          style={itemStyle(
            screen === "manager",
            "#2563eb"
          )}
        >
          📊 Dashboard
        </button>

        <button
          onClick={() => setScreen("supervisor")}
          style={itemStyle(
            screen === "supervisor",
            "#16a34a"
          )}
        >
          ➕ Production
        </button>

        <button
          onClick={() => setScreen("reports")}
          style={itemStyle(
            screen === "reports",
            "#f59e0b"
          )}
        >
          📄 Reports
        </button>

        <div
          style={{
            marginTop: "10px",
          }}
        >
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}

export default Navigation;
