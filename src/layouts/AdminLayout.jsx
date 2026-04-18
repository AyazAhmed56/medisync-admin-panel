import Sidebar from "../components/Sidebar";

export default function AdminLayout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Sidebar — fixed width, never shrinks, never scrolls with content */}
      <div
        style={{
          width: "256px",
          minWidth: "256px",
          flexShrink: 0,
          height: "100vh",
        }}
      >
        <Sidebar />
      </div>

      {/* Main content — scrolls independently */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          padding: "32px",
          backgroundColor: "#FAFAFA",
          height: "100vh",
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
