import React from "react";

export default function PaymentProcessing() {
  return (
    <div className="p-6 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-1">
      <h2 className="text-xl font-semibold mb-4">Payment Processing</h2>
      <ul className="space-y-2">
        <li>✅ Pay Now buttons for unpaid invoices</li>
        <li>💳 Secure Payment Forms</li>
        <li>📄 PDF Invoice Download</li>
        <li>🌍 Multi-currency support</li>
        <li>⚡ Failed Payment Retry Logic</li>
      </ul>
    </div>
  );
}

