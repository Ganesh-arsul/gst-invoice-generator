"use client";

import { useRef, useState } from "react";

import ItemTable, { InvoiceItem } from "./ItemTable";
import InvoiceSummary from "./InvoiceSummary";
import Footer from "./Footer";

export default function InvoiceForm() {
  const [companyName, setCompanyName] = useState("");
  const [customerName, setCustomerName] = useState("");

  const [invoiceNo] = useState(
    `INV-${Math.floor(Math.random() * 9000) + 1000}`
  );

  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: 1,
      name: "",
      qty: 1,
      price: 0,
      gst: 18,
    },
  ]);

  const invoiceRef = useRef<HTMLDivElement>(null);

  const resetForm = () => {
    setCompanyName("");
    setCustomerName("");
    setInvoiceDate(new Date().toISOString().split("T")[0]);

    setItems([
      {
        id: 1,
        name: "",
        qty: 1,
        price: 0,
        gst: 18,
      },
    ]);
  };

  const printInvoice = () => {
    window.print();
  };

 
  return (
    <div
      ref={invoiceRef}
      className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-8"
    >
      <h2 className="text-3xl font-bold text-slate-900 mb-8">
        Invoice Details
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block mb-2 font-semibold text-slate-700">
            Company Name
          </label>

          <input
            type="text"
            placeholder="Enter Company Name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-slate-700">
            Customer Name
          </label>

          <input
            type="text"
            placeholder="Enter Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-slate-700">
            Invoice Number
          </label>

          <input
            value={invoiceNo}
            readOnly
            className="w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 text-slate-900 font-semibold"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-slate-700">
            Invoice Date
          </label>

          <input
            type="date"
            value={invoiceDate}
            onChange={(e) => setInvoiceDate(e.target.value)}
           className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900"
          />
        </div>

      </div>

      <ItemTable
        items={items}
        setItems={setItems}
      />

      <InvoiceSummary
        items={items}
      />

            <div className="mt-10 flex flex-wrap justify-center gap-4">

       
        <button
          onClick={printInvoice}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Print Invoice
        </button>

        <button
          onClick={resetForm}
          className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Reset
        </button>

      </div>

      <div className="mt-10">
        <Footer />
      </div>

    </div>
  );
}