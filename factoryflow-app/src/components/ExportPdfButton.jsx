function ExportPdfButton() {
  const handleExport = () => {
    window.print();
  };

  return (
    <button
      onClick={handleExport}
      style={{
        background: "#f59e0b",
        color: "white",
        border: "none",
        padding: "14px 22px",
        borderRadius: "12px",
        fontWeight: "600",
        cursor: "pointer",
        marginTop: "20px",
      }}
    >
      📄 Export PDF
    </button>
  );
}

export default ExportPdfButton;
