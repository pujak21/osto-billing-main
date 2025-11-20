import React from "react";

export default function Invoices() {
  const invoices = [
    { id: "INV-001", amount: "$250", status: "Paid" },
    { id: "INV-002", amount: "$450", status: "Unpaid" },
    { id: "INV-003", amount: "$300", status: "Pending" },
  ];

  const statusColor = (status) => {
    switch (status) {
      case "Paid": return "bg-green-100 text-green-800";
      case "Unpaid": return "bg-red-100 text-red-800";
      case "Pending": return "bg-yellow-100 text-yellow-800";
      default: return "";
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
      <h2 className="text-xl font-semibold mb-4 text-purple-500">Invoices</h2>
      {invoices.map((inv, idx) => (
        <div key={idx} className="flex justify-between items-center mb-2">
          <span>{inv.id}</span>
          <span>{inv.amount}</span>
          <span className={`px-2 py-1 rounded-full text-sm ${statusColor(inv.status)}`}>
            {inv.status}
          </span>
        </div>
      ))}
    </div>
  );
}
