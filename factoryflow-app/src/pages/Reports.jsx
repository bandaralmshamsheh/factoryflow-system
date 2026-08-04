import { useContext } from "react";
import { ProductionContext } from "../contexts/ProductionContext";
import productionLines from "../data/productionLines";
import StatCard from "../components/StatCard";
import ExportPdfButton from "../components/ExportPdfButton";

function Reports() {
  const { todayEntries } =
    useContext(ProductionContext);

  const totalProduction = todayEntries.reduce(
    (sum, entry) => sum + Number(entry.pieces || 0),
    0
  );

  const linePerformance = productionLines.map((line) => {
    const produced = todayEntries
      .filter((entry) => entry.line === line.name)
      .reduce(
        (sum, entry) => sum + Number(entry.pieces || 0),
        0
      );

    return {
      ...line,
      produced,
    };
  });

  const bestLine = [...linePerformance].sort(
    (a, b) => b.produced - a.produced
  )[0];

  const worstLine = [...linePerformance].sort(
    (a, b) => a.produced - b.produced
  )[0];

  return (
    <>
      <h1>Reports Center</h1>

      <p>Production Summary For Today</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(200px,1fr))",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <StatCard
          title="Total Production"
          value={totalProduction}
        />

        <StatCard
          title="Records"
          value={todayEntries.length}
        />

        <StatCard
          title="Best Line"
          value={bestLine?.name || "-"}
        />

        <StatCard
          title="Lowest Line"
          value={worstLine?.name || "-"}
        />
      </div>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        <h3>Line Performance</h3>

        {linePerformance.map((line) => (
          <div
            key={line.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 0",
              borderBottom:
                "1px solid #334155",
            }}
          >
            <span>{line.name}</span>

            <strong>
              {line.produced} Pieces
            </strong>
          </div>
        ))}
      </div>

      <ExportPdfButton 
      entries={todayEntries} />

    </>
  );
}

export default Reports;
