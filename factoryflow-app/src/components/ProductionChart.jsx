import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function ProductionChart({ entries }) {
  const chartData = entries.map((entry) => ({
    hour: entry.hour,
    pieces: Number(entry.pieces || 0),
  }));

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px",
      }}
    >
      <h3>Hourly Production</h3>

      <div style={{ width: "100%", height: "350px" }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid stroke="#334155" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="pieces"
              fill="#2563eb"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ProductionChart;
