function ProductionTable({ entries }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px",
        overflowX: "auto",
      }}
    >
      <h3>Production Records</h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "15px",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#334155",
            }}
          >
            <th style={{ padding: "12px" }}>Time</th>
            <th style={{ padding: "12px" }}>Production Line</th>
            <th style={{ padding: "12px" }}>Pieces</th>
            <th style={{ padding: "12px" }}>Notes</th>
            <th style={{ padding: "12px" }}>Created</th>
          </tr>
        </thead>

        <tbody>
          {entries.map((entry) => (
            <tr
              key={entry.id}
              style={{
                borderBottom: "1px solid #334155",
              }}
            >
              <td style={{ padding: "12px" }}>
                {entry.hour}
              </td>

              <td style={{ padding: "12px" }}>
                {entry.line}
              </td>

              <td
                style={{
                  padding: "12px",
                  fontWeight: "bold",
                  color: "#22c55e",
                }}
              >
                {entry.pieces}
              </td>

              <td style={{ padding: "12px" }}>
                {entry.notes || "-"}
              </td>

              <td style={{ padding: "12px" }}>
                {entry.createdAt
                  ? new Date(
                      entry.createdAt
                    ).toLocaleDateString()
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductionTable;
