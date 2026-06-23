import InvoiceForm from "@/components/InvoiceForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">

      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-7xl text-center">

          <h1 className="text-5xl md:text-6xl font-extrabold text-white">
            Invoice & GST Generator
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
            Generate GST invoices instantly with automatic tax calculation,
            PDF download, and print support.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <span className="rounded-full bg-blue-600 px-5 py-2 font-medium text-white shadow-lg">
              GST Ready
            </span>

            <span className="rounded-full bg-green-600 px-5 py-2 font-medium text-white shadow-lg">
              PDF Export
            </span>

            <span className="rounded-full bg-purple-600 px-5 py-2 font-medium text-white shadow-lg">
              Free Tool
            </span>

          </div>

        </div>
      </section>

      {/* Invoice Form */}
      <section className="px-6 pb-16">

        <div className="mx-auto max-w-7xl rounded-3xl bg-white p-8 shadow-2xl">

          <InvoiceForm />

        </div>

      </section>

    </main>
  );
}