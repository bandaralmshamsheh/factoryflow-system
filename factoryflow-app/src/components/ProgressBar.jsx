function ProgressBar({ value }) {
  const safeValue = Math.min(
    Math.max(Number(value || 0), 0),
    100
  );

  return (
    <div
      style={{
        background: "#334155",
        height: "18px",
        borderRadius: "999px",
        overflow: "hidden",
        marginTop: "10px",
        width: "100%",
      }}
    >
      <div
        style={{
          width: `${safeValue}%`,
          height: "100%",
          background:
            safeValue >= 100
              ? "#22c55e"
              : safeValue >= 70
              ? "#3b82f6"
              : safeValue >= 40
              ? "#f59e0b"
              : "#ef4444",
          transition: "all 0.4s ease",
        }}
      />
    </div>
  );
}

export default ProgressBar;
