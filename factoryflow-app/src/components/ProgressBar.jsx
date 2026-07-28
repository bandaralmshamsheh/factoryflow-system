function ProgressBar({ value }) {
  return (
    <div
      style={{
        background: "#334155",
        height: "16px",
        borderRadius: "20px",
        overflow: "hidden",
        marginTop: "10px",
      }}
    >
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          background: "#22c55e",
        }}
      />
    </div>
  );
}

export default ProgressBar;
