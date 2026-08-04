import { jsPDF } from "jspdf";

function ExportPdfButton() {
  const handleExport = () => {
    const pdf = new jsPDF();

    pdf.setFontSize(20);
    pdf.text("FactoryFlow Report", 20, 20);

    pdf.setFontSize(12);
    pdf.text(
      `Date: ${new Date().toLocaleDateString()}`,
      20,
      35
    );

    pdf.text(
      "Production Monitoring System",
      20,
      45
    );

    pdf.save("FactoryFlow_Report.pdf");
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
