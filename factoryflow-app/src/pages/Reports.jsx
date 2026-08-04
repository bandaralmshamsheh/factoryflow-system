import { useContext } from "react";
import { ProductionContext } from "../contexts/ProductionContext";
import productionLines from "../data/productionLines";
import StatCard from "../components/StatCard";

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
    </>
  );
}

export default Reports;
