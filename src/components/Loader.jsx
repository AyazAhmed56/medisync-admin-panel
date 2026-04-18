// src/components/Loader.jsx

export default function Loader() {
  return (
    <div className="flex justify-center items-center h-40">
      <div
        className="animate-spin rounded-full h-10 w-10"
        style={{
          border: "3px solid #E0E0E0",
          borderTopColor: "#2E7D32",
        }}
      />
    </div>
  );
}
