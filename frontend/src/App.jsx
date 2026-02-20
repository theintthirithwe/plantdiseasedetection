import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastProvider } from "./components/ToastProvider";
import HomePage from "./pages/HomePage";
import UploadPage from "./pages/UploadPage";
import DiseasePage from "./pages/DiseasePage";

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/disease/:plant/:label" element={<DiseasePage />} />
      </Routes>
    </ToastProvider>
  );
}
