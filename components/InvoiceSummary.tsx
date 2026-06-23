interface Item {
  id: number;
  name: string;
  qty: number;
  price: number;
  gst: number;
}

interface Props {
  items: Item[];
}

export default function InvoiceSummary({ items }: Props) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  const gstAmount = items.reduce(
    (sum, item) => sum + (item.qty * item.price * item.gst) / 100,
    0
  );

  const grandTotal = subtotal + gstAmount;

  const totalQty = items.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">

      <h2 className="mb-6 text-3xl font-bold text-slate-800">
        Invoice Summary
      </h2>

      <div className="space-y-4">

        <div className="flex justify-between text-slate-700">
          <span>Total Items</span>
          <span className="font-semibold">
            {items.length}
          </span>
        </div>

        <div className="flex justify-between text-slate-700">
          <span>Total Quantity</span>
          <span className="font-semibold">
            {totalQty}
          </span>
        </div>

        <div className="flex justify-between text-slate-700">
          <span>Subtotal</span>
          <span className="font-semibold">
            ₹ {subtotal.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-green-700">
          <span>GST Amount</span>
          <span className="font-semibold">
            ₹ {gstAmount.toFixed(2)}
          </span>
        </div>

        <hr className="my-4" />

        <div className="rounded-xl bg-blue-600 p-5">
  <div className="flex justify-between">
    <span className="text-2xl font-bold text-white">
      Grand Total
    </span>

    <span className="text-3xl font-bold text-white">
      ₹ {grandTotal.toFixed(2)}
    </span>
  </div>
</div>

      </div>

    </div>
  );
}