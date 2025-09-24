import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Customer from "./pages/Customer";
import Checker from "./pages/Checker";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <nav>
          <Link to="/">Customer</Link> |{" "}
          <Link to="/checker">Checker</Link> |{" "}
          <Link to="/admin">Admin</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Customer />} />
          <Route path="/checker" element={<Checker />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
