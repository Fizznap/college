"use client";

import { Download, CreditCard, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FeesDetails() {
  const feeBreakdown = [
    { name: "Registration Fee", amount: 500, status: "Paid", date: "May 20, 2024" },
    { name: "Tuition Fee", amount: 15000, status: "Pending", date: "-" },
    { name: "Library Fee", amount: 2000, status: "Pending", date: "-" },
    { name: "Laboratory Fee", amount: 5000, status: "Pending", date: "-" },
    { name: "Other Dues", amount: 1000, status: "Pending", date: "-" },
  ];

  const totalPending = feeBreakdown.filter(f => f.status === "Pending").reduce((acc, curr) => acc + curr.amount, 0);

  const paymentHistory = [
    { id: "TXN982347", date: "May 20, 2024", amount: 500, type: "Registration Fee", status: "Success", mode: "UPI" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold text-primary">Fees Details</h1>
          <p className="text-muted-foreground text-sm">Academic Year 2024-2025</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Total Outstanding Card */}
        <div className="md:col-span-1 bg-white rounded-xl shadow-sm border border-border p-6 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4">
            <Clock className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Total Outstanding</p>
          <h2 className="text-3xl font-bold text-foreground mb-6">₹{totalPending.toLocaleString()}</h2>
          <Button className="w-full bg-accent text-primary hover:bg-accent-hover font-bold shadow-md">
            <CreditCard className="w-4 h-4 mr-2" />
            Pay Now
          </Button>
        </div>

        {/* Fee Breakdown */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-muted/30">
            <h3 className="font-bold text-primary">Fee Breakdown</h3>
          </div>
          <div className="divide-y divide-border">
            {feeBreakdown.map((item, index) => (
              <div key={index} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Due: {item.status === "Pending" ? "Immediate" : "Paid on " + item.date}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <span className="font-bold">₹{item.amount.toLocaleString()}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    item.status === "Paid" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
            <div className="px-6 py-4 bg-primary/5 flex items-center justify-between">
              <span className="font-bold text-primary">Total Amount Pending</span>
              <span className="font-bold text-xl text-primary">₹{totalPending.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden mt-8">
        <div className="px-6 py-4 border-b border-border bg-muted/30 flex justify-between items-center">
          <h3 className="font-bold text-primary">Payment History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
              <tr>
                <th className="px-6 py-3 font-semibold">Transaction ID</th>
                <th className="px-6 py-3 font-semibold">Date</th>
                <th className="px-6 py-3 font-semibold">Particulars</th>
                <th className="px-6 py-3 font-semibold">Mode</th>
                <th className="px-6 py-3 font-semibold text-right">Amount</th>
                <th className="px-6 py-3 font-semibold text-center">Status</th>
                <th className="px-6 py-3 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paymentHistory.map((txn, index) => (
                <tr key={index} className="bg-white hover:bg-muted/20">
                  <td className="px-6 py-4 font-mono text-xs">{txn.id}</td>
                  <td className="px-6 py-4">{txn.date}</td>
                  <td className="px-6 py-4 font-medium">{txn.type}</td>
                  <td className="px-6 py-4">{txn.mode}</td>
                  <td className="px-6 py-4 text-right font-bold">₹{txn.amount}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Button variant="ghost" size="sm" className="h-8 text-primary hover:bg-primary/10">
                      <Download className="w-4 h-4 mr-1.5" />
                      Receipt
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
