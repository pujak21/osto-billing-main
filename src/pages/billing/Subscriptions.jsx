import React from "react";

export default function Subscriptions() {
  const modules = [
    { name: "Cloud Security", status: "Active" },
    { name: "Endpoint Security", status: "Payment Failed" },
    { name: "Network Security", status: "Grace Period" },
    { name: "Compliance & VAPT", status: "Expired" },
  ];

  const statusColor = (status) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-800";
      case "Payment Failed": return "bg-red-100 text-red-800";
      case "Grace Period": return "bg-yellow-100 text-yellow-800";
      case "Expired": return "bg-gray-200 text-gray-800";
      default: return "";
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
      <h2 className="text-xl font-semibold mb-4 text-teal-500">Subscriptions</h2>
      {modules.map((mod, idx) => (
        <div key={idx} className="flex justify-between items-center mb-3">
          <span className="font-medium">{mod.name}</span>
          <span className={`px-3 py-1 rounded-full text-sm ${statusColor(mod.status)}`}>
            {mod.status}
          </span>
        </div>
      ))}
    </div>
  );
}
