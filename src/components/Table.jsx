// src/components/Table.jsx

export default function Table({ columns, data, renderActions }) {
  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        fontFamily: "'Inter', sans-serif",
        /* Scroll lives HERE — not on the page, not on the sidebar */
        overflowX: "auto",
        overflowY: "visible",
        width: "100%",
      }}
    >
      <table
        style={{
          borderCollapse: "collapse",
          /* Wide enough to trigger scroll inside the container */
          minWidth: "900px",
          width: "100%",
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: "#F5F5F5",
              borderBottom: "2px solid #E0E0E0",
            }}
          >
            {columns.map((col, i) => (
              <th
                key={i}
                style={{
                  padding: "12px 16px",
                  textAlign: "left",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#757575",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  whiteSpace: "nowrap",
                }}
              >
                {col}
              </th>
            ))}
            {renderActions && (
              <th
                style={{
                  padding: "12px 16px",
                  textAlign: "center",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#757575",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  whiteSpace: "nowrap",
                }}
              >
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              style={{
                borderBottom: "1px solid #E0E0E0",
                backgroundColor: i % 2 === 0 ? "#FFFFFF" : "#FAFAFA",
                transition: "background-color 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#F1F8E9")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor =
                  i % 2 === 0 ? "#FFFFFF" : "#FAFAFA")
              }
            >
              {columns.map((col, j) => (
                <td
                  key={j}
                  style={{
                    padding: "12px 16px",
                    fontSize: "14px",
                    color: "#212121",
                    whiteSpace: "nowrap",
                  }}
                >
                  {row[col]}
                </td>
              ))}

              {renderActions && (
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  {renderActions(row)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
