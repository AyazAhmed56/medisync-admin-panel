import { useLocation } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";

const fieldStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const labelStyle = {
  fontSize: "11px",
  fontWeight: "600",
  color: "#757575",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const valueStyle = {
  fontSize: "15px",
  fontWeight: "500",
  color: "#212121",
};

export default function DoctorDetails() {
  const { state } = useLocation();
  const doctor = state;

  return (
    <AdminLayout>
      <div style={{ marginBottom: "24px" }}>
        <h1
          style={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#212121",
            margin: "0 0 4px 0",
            letterSpacing: "0.15px",
          }}
        >
          Doctor Details
        </h1>
        <p style={{ fontSize: "14px", color: "#757575", margin: 0 }}>
          Full profile and submitted documents
        </p>
      </div>

      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        {/* Header strip */}
        <div
          style={{
            backgroundColor: "#2E7D32",
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              backgroundColor: "#66BB6A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: "700",
              color: "#FFFFFF",
              flexShrink: 0,
            }}
          >
            {doctor?.name?.[0]?.toUpperCase() ?? "D"}
          </div>
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: "700",
                color: "#FFFFFF",
              }}
            >
              {doctor?.name}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "13px",
                color: "rgba(255,255,255,0.75)",
              }}
            >
              {doctor?.specialization}
            </p>
          </div>
        </div>

        {/* Info grid */}
        <div
          style={{
            padding: "24px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            borderBottom: "1px solid #E0E0E0",
          }}
        >
          <div style={fieldStyle}>
            <span style={labelStyle}>Email</span>
            <span style={valueStyle}>{doctor?.email}</span>
          </div>
          <div style={fieldStyle}>
            <span style={labelStyle}>Experience</span>
            <span style={valueStyle}>{doctor?.experience}</span>
          </div>
          <div style={fieldStyle}>
            <span style={labelStyle}>Specialization</span>
            <span style={valueStyle}>{doctor?.specialization}</span>
          </div>
        </div>

        {/* Documents */}
        <div style={{ padding: "24px" }}>
          <h2
            style={{
              fontSize: "13px",
              fontWeight: "600",
              color: "#757575",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              margin: "0 0 14px 0",
            }}
          >
            Documents
          </h2>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {doctor?.documents?.map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1.5px solid #2E7D32",
                  color: "#2E7D32",
                  fontSize: "13px",
                  fontWeight: "500",
                  textDecoration: "none",
                  backgroundColor: "#F1F8E9",
                  transition: "background-color 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#DCEDC8")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#F1F8E9")
                }
              >
                📄 View Doc {i + 1}
              </a>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
