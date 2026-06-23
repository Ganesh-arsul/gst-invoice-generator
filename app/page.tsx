import InvoiceForm from "@/components/InvoiceForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white">
            Invoice & GST Generator
          </h1>

          <p className="text-slate-300 mt-3 text-lg">
            Generate professional invoices with automatic GST calculation.
          </p>
        </div>

        <InvoiceForm />
      </div>
    </main>
  );
}