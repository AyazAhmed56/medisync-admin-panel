import { useEffect, useState } from "react";
import { getPatients } from "../services/patientService";
import AdminLayout from "../layouts/AdminLayout";
import Table from "../components/Table";

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const data = await getPatients();
      setPatients(data);
    };
    fetch();
  }, []);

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
          Patients
        </h1>
        <p style={{ fontSize: "14px", color: "#757575", margin: 0 }}>
          Registered patients on the platform
        </p>
      </div>

      <Table
        columns={["uid", "name", "email", "age", "gender"]}
        data={patients.map((p) => ({
          uid: p.uid,
          name: p.name,
          email: p.email,
          age: p.age,
          gender: p.gender?.toLocaleString() || "",
        }))}
      />
    </AdminLayout>
  );
}
