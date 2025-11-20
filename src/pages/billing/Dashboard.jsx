import React from "react";
import Subscriptions from "./Subscriptions";
import BillingAdmin from "./BillingAdmin";
import Invoices from "./Invoices";
import PaymentProcessing from "./PaymentProcessing";

export default function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        Osto Billing Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Subscriptions />
        <BillingAdmin />
        <Invoices />
        <PaymentProcessing />
      </div>
    </div>
  );
}

