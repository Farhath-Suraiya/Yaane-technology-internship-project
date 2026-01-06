import { BrowserRouter, Routes, Route } from "react-router-dom";
import MediaVaultHomepagePage from "./pages/MediaVaultHomepage";
import LoginPage from "./pages/LoginPage";
import CloudSelectPage from "./pages/CloudSelectPage";
import DashboardPage from "./pages/DashboardPage";
import PatientFormPage from "./pages/PatientFormPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MediaVaultHomepagePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cloud-select" element={<CloudSelectPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/add-patient" element={<PatientFormPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;