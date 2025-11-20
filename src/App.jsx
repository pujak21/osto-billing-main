import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/billing/Dashboard";

// Optional: You can add a simple landing page
function Home() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Osto Billing Platform</h1>
      <p className="mb-6">Manage subscriptions, invoices, and payments all in one place.</p>
      <Link
        to="/dashboard"
        className="px-6 py-3 bg-teal-400 text-white rounded-lg hover:bg-teal-300 transition"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar */}
        <nav className="bg-gray-800 text-white p-4 flex justify-between">
          <Link to="/" className="font-bold text-xl">Osto Billing</Link>
          <div className="space-x-4">
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 p-4 text-center mt-10">
          © 2025 Osto.one - Billing Platform. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}
