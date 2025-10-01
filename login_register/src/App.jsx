import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // <-- Added Navigate
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from "./Signup.jsx";
import Login from "./Login.jsx";
import Home from "./Home.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} /> {/* Redirect root to /register */}
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
