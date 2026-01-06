import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // Mock login success
    window.location.href = "cloud-select";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#020617",
        color: "white",
      }}
    >
      <div
        style={{
          width: "350px",
          padding: "30px",
          borderRadius: "16px",
          background: "#020024",
          boxShadow: "0 0 30px rgba(0,255,136,0.15)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Login
        </h2>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        {/* Normal Login */}
        <button style={loginBtn} onClick={handleLogin}>
          Login
        </button>

        <div style={{ textAlign: "center", margin: "15px 0" }}>
          OR
        </div>

        {/* Google Login */}
        <button
          onClick={() => window.location.href = "/cloud-select"}
          style={googleBtn}
        >
          Login with Google
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "10px",
  border: "none",
  outline: "none",
  fontSize: "14px",
};

const loginBtn = {
  width: "100%",
  padding: "12px",
  borderRadius: "25px",
  border: "none",
  background: "linear-gradient(135deg,#00ff88,#0088ff)",
  color: "#000",
  fontWeight: "bold",
  cursor: "pointer",
};

const googleBtn = {
  width: "100%",
  padding: "12px",
  borderRadius: "25px",
  border: "none",
  background: "#4285F4",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};