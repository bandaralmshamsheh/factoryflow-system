import { useContext } from "react";
import { ProductionContext } from "../contexts/ProductionContext";
import productionLines from "../data/productionLines";
import StatCard from "../components/StatCard";
import ProductionTable from "../components/ProductionTable";
import ProgressBar from "../components/ProgressBar";
import ProductionChart from "../components/ProductionChart";
import LinePerformanceChart from "../components/LinePerformanceChart";

function ManagerDashboard() {
  const { todayEntries } =
    useContext(ProductionContext);

  const totalProduction = todayEntries.reduce(
    (sum, entry) => sum + Number(entry.pieces || 0),
    0
  );

  const target = productionLines.reduce(
    (sum, line) => sum + line.target,
    0
  );

  const achievement =
    target > 0
      ? ((totalProduction / target) * 100).toFixed(1)
      : 0;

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
      achievement:
        line.target > 0
          ? ((produced / line.target) * 100).toFixed(1)
          : 0,
    };
  });

  const bestLine = [...linePerformance].sort(
    (a, b) => b.produced - a.produced
  )[0];

  const worstLine = [...linePerformance].sort(
    (a, b) => a.produced - b.produced
  )[0];

  const averageProduction =
    linePerformance.length > 0
      ? Math.round(
          totalProduction / linePerformance.length
        )
      : 0;

  const lastEntry =
    todayEntries.length > 0
      ? todayEntries[todayEntries.length - 1]
      : null;

  return (
    <>
      <h1>FactoryFlow</h1>

      <h2>Knitting World Garments Factory</h2>

      <p>Production Monitoring Dashboard</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(180px,1fr))",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <StatCard
          title="Today's Production"
          value={totalProduction}
        />

        <StatCard
          title="Daily Target"
          value={target}
        />

        <StatCard
          title="Achievement"
          value={`${achievement}%`}
        />

        <StatCard
          title="Lines"
          value={productionLines.length}
        />

        <StatCard
          title="Average Production"
          value={averageProduction}
        />

        <StatCard
          title="Today's Records"
          value={todayEntries.length}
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
        <h3>Today's Factory Progress</h3>

        <p>
          {totalProduction} / {target} Pieces
        </p>

        <ProgressBar
          value={Math.min(
            Number(achievement),
            100
          )}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>Best Performing Line</h3>
          <h2>{bestLine?.name || "-"}</h2>
          <p>{bestLine?.produced || 0} Pieces</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>Lowest Performing Line</h3>
          <h2>{worstLine?.name || "-"}</h2>
          <p>{worstLine?.produced || 0} Pieces</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>Last Update</h3>
          <p>{lastEntry?.hour || "No Data"}</p>
        </div>
      </div>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        <h3>Today's Line Performance</h3>

        {linePerformance.map((line) => (
          <div
            key={line.id}
            style={{
              marginBottom: "20px",
            }}
          >
            <strong>{line.name}</strong>

            <p>
              {line.produced} / {line.target} Pieces
            </p>

            <ProgressBar
              value={Math.min(
                Number(line.achievement),
                100
              )}
            />
          </div>
        ))}
      </div>

      <ProductionChart entries={todayEntries} />

      <LinePerformanceChart
        data={linePerformance}
      />

      <ProductionTable entries={todayEntries} />
    </>
  );
}

export default ManagerDashboard;
