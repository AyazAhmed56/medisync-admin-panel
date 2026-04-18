import { useEffect, useState } from "react";
import { getAllDoctors } from "../services/doctorService";
import { getPatients } from "../services/patientService";
import AdminLayout from "../layouts/AdminLayout";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    pending: 0,
    approved: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      const doctors = await getAllDoctors();
      const patients = await getPatients();

      setStats({
        doctors: doctors.length,
        patients: patients.length,
        pending: doctors.filter((d) => d.status === "rejected").length,
        approved: doctors.filter((d) => d.status === "approved").length,
      });
    };

    fetchData();
  }, []);

  return (
    <AdminLayout>
      <div style={{ marginBottom: "28px" }}>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: "700",
            color: "#212121",
            margin: "0 0 4px 0",
            letterSpacing: "0.15px",
          }}
        >
          Dashboard
        </h1>
        <p style={{ fontSize: "14px", color: "#757575", margin: 0 }}>
          Overview of your healthcare platform
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        <StatCard title="Total Doctors" value={stats.doctors} />
        <StatCard title="Total Patients" value={stats.patients} />
        <StatCard title="Pending" value={stats.pending} />
        <StatCard title="Approved" value={stats.approved} />
      </div>
    </AdminLayout>
  );
}
