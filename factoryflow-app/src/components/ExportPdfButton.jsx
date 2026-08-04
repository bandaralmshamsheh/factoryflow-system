import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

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

    autoTable(pdf, {
      startY: 70,
      head: [["Line", "Hour", "Pieces"]],
      body: [
        ["Sewing A", "08:00", "120"],
        ["Sewing B", "09:00", "150"],
        ["Packing", "10:00", "100"],
        ["Finishing", "11:00", "80"],
      ],
      theme: "grid",
    });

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
