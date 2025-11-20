import React from "react";

export default function BillingAdmin() {
  return (
    <div className="p-6 bg-gradient-to-r from-teal-400 to-cyan-400 text-white rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-1">
      <h2 className="text-xl font-semibold mb-4">Billing Admin</h2>
      <ul className="space-y-2">
        <li>💳 Manage Payment Methods</li>
        <li>📧 Update Billing Emails</li>
        <li>🏢 Update Address & Tax Info</li>
        <li>🔄 Configure Backup Payment</li>
        <li>🔔 Notification Preferences</li>
      </ul>
    </div>
  );
}
