// src/components/StatCard.jsx

export default function StatCard({ title, value }) {
  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        padding: "20px 24px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        borderLeft: "4px solid #2E7D32",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <h2
        style={{
          fontSize: "12px",
          fontWeight: "500",
          color: "#757575",
          margin: "0 0 8px 0",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#212121",
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        {value}
      </p>
    </div>
  );
}
