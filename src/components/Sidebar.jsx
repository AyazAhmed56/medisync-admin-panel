import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Dashboard" },
  { to: "/doctors", label: "Doctors" },
  { to: "/patients", label: "Patients" },
];

export default function Sidebar() {
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("isAdmin");
    window.location.href = "/login";
  };

  return (
    <div
      style={{
        width: "256px",
        height: "100vh",
        backgroundColor: "#1B5E20",
        color: "#FFFFFF",
        padding: "24px 20px",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', sans-serif",
        boxShadow: "2px 0 8px rgba(0,0,0,0.15)",
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        overflowY: "auto",
      }}
    >
      {/* Logo / Title */}
      <div style={{ marginBottom: "32px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "4px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              backgroundColor: "#66BB6A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: "16px" }}>🌿</span>
          </div>
          <h1
            style={{
              fontSize: "18px",
              fontWeight: "700",
              letterSpacing: "0.15px",
              color: "#FFFFFF",
              margin: 0,
            }}
          >
            Admin Panel
          </h1>
        </div>
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(255,255,255,0.12)",
            marginTop: "20px",
          }}
        />
      </div>

      {/* Nav Links */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {navLinks.map(({ to, label }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: isActive ? "600" : "400",
                color: isActive ? "#FFFFFF" : "rgba(255,255,255,0.7)",
                backgroundColor: isActive
                  ? "rgba(102,187,106,0.25)"
                  : "transparent",
                borderLeft: isActive
                  ? "3px solid #66BB6A"
                  : "3px solid transparent",
                transition: "all 0.15s ease",
              }}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom: logout + version */}
      <div style={{ marginTop: "auto" }}>
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(255,255,255,0.12)",
            marginBottom: "16px",
          }}
        />
        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "9px 14px",
            borderRadius: "8px",
            border: "1.5px solid rgba(255,255,255,0.25)",
            backgroundColor: "transparent",
            color: "rgba(255,255,255,0.8)",
            fontSize: "13px",
            fontWeight: "500",
            cursor: "pointer",
            textAlign: "left",
            marginBottom: "12px",
            transition: "background-color 0.15s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "transparent")
          }
        >
          🚪 Logout
        </button>
        <p
          style={{
            fontSize: "11px",
            color: "rgba(255,255,255,0.4)",
            margin: 0,
            letterSpacing: "0.5px",
          }}
        >
          Ayurvedic Health v1.0
        </p>
      </div>
    </div>
  );
}
