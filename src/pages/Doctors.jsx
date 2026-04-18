import { useEffect, useState } from "react";
import { getAllDoctors, updateDoctorStatus } from "../services/doctorService";
import AdminLayout from "../layouts/AdminLayout";
import Table from "../components/Table";

const STATUS_STYLES = {
  approved: { bg: "#E8F5E9", color: "#2E7D32" },
  pending: { bg: "#FFF8E1", color: "#F57F17" },
  rejected: { bg: "#FFEBEE", color: "#C62828" },
};

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      const data = await getAllDoctors();
      setDoctors(data);
    };

    fetchDoctors();
  }, []);

  const handleAction = async (id, status) => {
    await updateDoctorStatus(id, status);

    setDoctors((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              isVerified: status === "approved", // 🔥 correct field
            }
          : doc,
      ),
    );
  };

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
          Doctors
        </h1>
        <p style={{ fontSize: "14px", color: "#757575", margin: 0 }}>
          Manage doctor registrations and approvals
        </p>
      </div>

      <Table
        columns={[
          "name",
          "email",
          "phone",
          "specialization",
          "experience",
          "clinicName",
          "status",
          "createdAt",
          "uniqueId",
        ]}
        data={doctors.map((d) => {
          const s = d.isVerified ? "approved" : "rejected";
          const style = STATUS_STYLES[s];

          return {
            // id: d.id,
            name: d.name,
            email: d.email,
            phone: d.phone,
            specialization: d.specialistIn, // ✅ fixed
            experience: d.experience,
            clinicName: d.currentClinicId,
            status: (
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: "12px",
                  backgroundColor: style.bg,
                  color: style.color,
                }}
              >
                {s}
              </span>
            ),
            createdAt: d.createdAt?.toDate?.().toLocaleString() || "",
            uniqueId: d.uniqueId,
          };
        })}
        renderActions={(row) => (
          <div
            style={{ display: "flex", gap: "8px", justifyContent: "center" }}
          >
            <button
              onClick={() => handleAction(row.id, "approved")}
              style={{
                padding: "6px 14px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#2E7D32",
                color: "#FFFFFF",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "background-color 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#1B5E20")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#2E7D32")
              }
            >
              Approve
            </button>
            <button
              onClick={() => handleAction(row.id, "rejected")}
              style={{
                padding: "6px 14px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#FFEBEE",
                color: "#C62828",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "background-color 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#FFCDD2")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#FFEBEE")
              }
            >
              Reject
            </button>
          </div>
        )}
      />
    </AdminLayout>
  );
}
