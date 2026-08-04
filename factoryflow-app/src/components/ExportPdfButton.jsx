import { jsPDF } from "jspdf";

function ExportPdfButton() {
  const handleExport = () => {
    const pdf = new jsPDF();

    pdf.setFillColor(37, 99, 235);
    pdf.rect(0, 0, 210, 30, "F");

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(22);
    pdf.text("FactoryFlow", 20, 18);

    pdf.setTextColor(0, 0, 0);

    pdf.setFontSize(16);
    pdf.text("Production Report", 20, 45);

    pdf.setFontSize(11);
    pdf.text(
      `Date: ${new Date().toLocaleDateString()}`,
      20,
      55
    );

    pdf.line(20, 65, 190, 65);

    pdf.setFontSize(13);
    pdf.text("Report Summary", 20, 80);

    pdf.setFontSize(11);
    pdf.text("• Production data exported successfully", 25, 95);
    pdf.text("• Generated from FactoryFlow System", 25, 105);
    pdf.text("• Real-Time Production Monitoring", 25, 115);

    pdf.line(20, 130, 190, 130);

    pdf.setFontSize(10);
    pdf.text(
      "FactoryFlow - Professional Production Monitoring System",
      20,
      150
    );

    pdf.save(
      `FactoryFlow_Report_${new Date()
        .toISOString()
        .split("T")[0]}.pdf`
    );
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
