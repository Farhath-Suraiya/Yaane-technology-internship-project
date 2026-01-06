import { useEffect, useState } from "react";

export default function DashboardPage() {
  const storage = localStorage.getItem("cloudStorage");
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(saved);
  }, []);

  return (
    <div style={container}>
      {/* Header */}
      <div style={header}>
        <h1>MediVault Dashboard</h1>
        <p style={{ color: "#00ff88" }}>
          Storage Selected: {storage || "Not selected"}
        </p>
      </div>

      {/* Cards */}
      <div style={grid}>
        <div
          style={card}
          onClick={() => (window.location.href = "/add-patient")}
        >
          ➕ Add Patient
        </div>

        <div style={card}>📄 Reports</div>
        <div style={card}>📤 Export</div>
      </div>

      {/* Patient List */}
      <h2 style={{ marginTop: "40px" }}>Patient Records</h2>

      {patients.length === 0 ? (
        <p style={{ opacity: 0.7 }}>No patient records found</p>
      ) : (
        <table style={table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Condition</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p, index) => (
              <tr key={index}>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.condition}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* styles */

const container = {
  minHeight: "100vh",
  background: "#020617",
  color: "white",
  padding: "30px",
};

const header = {
  marginBottom: "30px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
};

const card = {
  background: "linear-gradient(135deg, #0f172a, #020024)",
  borderRadius: "16px",
  padding: "25px",
  fontSize: "18px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 0 25px rgba(0,255,136,0.15)",
};

const table = {
  width: "100%",
  marginTop: "20px",
  borderCollapse: "collapse",
};

