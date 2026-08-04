function StatCard({ title, value }) {
  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
        padding: "20px",
        borderRadius: "16px",
        textAlign: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        border: "1px solid #475569",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#94a3b8",
          fontSize: "14px",
        }}
      >
        {title}
      </p>

      <h2
        style={{
          marginTop: "10px",
          marginBottom: 0,
          color: "#ffffff",
          fontSize: "28px",
          fontWeight: "700",
        }}
      >
        {value}
      </h2>
    </div>
  );
}

export default StatCard;
