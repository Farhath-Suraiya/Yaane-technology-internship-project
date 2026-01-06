import { useState } from "react";

export default function PatientFormPage() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [condition, setCondition] = useState("");

  const handleSubmit = () => {
    if (!name || !age || !gender || !condition) {
      alert("Please fill all fields");
      return;
    }

    const patient = {
      name,
      age,
      gender,
      condition,
      createdAt: new Date().toISOString(),
    };

    const existing =
      JSON.parse(localStorage.getItem("patients")) || [];

    existing.push(patient);
    localStorage.setItem("patients", JSON.stringify(existing));

    alert("Patient added successfully");

    setName("");
    setAge("");
    setGender("");
    setCondition("");
  };

  return (
    <div style={container}>
      <h2>Add Patient Record</h2>

      <div style={form}>
        <input
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={input}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={input}
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={input}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input
          placeholder="Medical Condition"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          style={input}
        />

        <button onClick={handleSubmit} style={btn}>
          Save Patient
        </button>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#020617",
  color: "white",
  padding: "40px",
};

const form = {
  maxWidth: "400px",
  marginTop: "30px",
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "14px",
  borderRadius: "10px",
  border: "none",
  outline: "none",
};

const btn = {
  width: "100%",
  padding: "14px",
  borderRadius: "25px",
  border: "none",
  background: "linear-gradient(135deg,#00ff88,#0088ff)",
  fontWeight: "bold",
  cursor: "pointer",
};
