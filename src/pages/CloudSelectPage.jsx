import { useState } from "react";

export default function CloudSelectPage() {
  const [selected, setSelected] = useState("");

  const handleContinue = () => {
    if (!selected) {
      alert("Please select a storage option");
      return;
    }

    // Save choice (mock)
    localStorage.setItem("cloudStorage", selected);

    window.location.href = "/dashboard";
  };

  return (
    <div style={container}>
      <h2>Select Storage Location</h2>

      <div style={grid}>
        <div
          style={card(selected === "Local")}
          onClick={() => setSelected("Local")}
        >
          🖥️ Local Storage
        </div>

        <div
          style={card(selected === "Google Drive")}
          onClick={() => setSelected("Google Drive")}
        >
          ☁️ Google Drive
        </div>

        <div
          style={card(selected === "AWS")}
          onClick={() => setSelected("AWS")}
        >
          ☁️ AWS Cloud
        </div>
      </div>

      <button style={btn} onClick={handleContinue}>
        Continue
      </button>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#020617",
  color: "white",
  padding: "40px",
  textAlign: "center",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginTop: "40px",
};

const card = (active) => ({
  padding: "30px",
  borderRadius: "16px",
  background: active
    ? "linear-gradient(135deg,#00ff88,#0088ff)"
    : "#020024",
  color: active ? "#000" : "#fff",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 0 20px rgba(0,255,136,0.2)",
});

const btn = {
  marginTop: "40px",
  padding: "14px 40px",
  borderRadius: "30px",
  border: "none",
  background: "#00ff88",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
};