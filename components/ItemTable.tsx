"use client";

export interface InvoiceItem {
    id: number;
    name: string;
    qty: number;
    price: number;
    gst: number;
}

interface Props {
    items: InvoiceItem[];
    setItems: React.Dispatch<React.SetStateAction<InvoiceItem[]>>;
}

export default function ItemTable({ items, setItems }: Props) {
    const updateItem = (
        index: number,
        field: keyof InvoiceItem,
        value: string | number
    ) => {
        const updated = [...items];
        updated[index] = {
            ...updated[index],
            [field]:
                field === "name"
                    ? value
                    : Number(value),
        };
        setItems(updated);
    };

    const addItem = () => {
        setItems([
            ...items,
            {
                id: Date.now(),
                name: "",
                qty: 1,
                price: 0,
                gst: 18,
            },
        ]);
    };

    const removeItem = (index: number) => {
        if (items.length === 1) return;
        setItems(items.filter((_, i) => i !== index));
    };

    return (
        <div className="mt-8">
            <div className="flex items-center justify-between mb-5">
                <h3 className="text-3xl font-bold text-slate-800">
                    Invoice Items
                </h3>

                <button
                    onClick={addItem}
                    className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                >
                    + Add Item
                </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="min-w-full bg-white">

                    <thead className="bg-slate-800">
                        <tr>
                            <th className="px-4 py-4 text-left font-semibold text-white">
                                Item
                            </th>

                            <th className="px-4 py-4 text-center font-semibold text-white">
                                Qty
                            </th>

                            <th className="px-4 py-4 text-center font-semibold text-white">
                                Price (₹)
                            </th>

                            <th className="px-4 py-4 text-center font-semibold text-white">
                                GST %
                            </th>

                            <th className="px-4 py-4 text-center font-semibold text-white">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map((item, index) => (
                            <tr key={item.id} className="border-t">

                                <td className="p-3">
                                    <input
                                        value={item.name}
                                        onChange={(e) =>
                                            updateItem(index, "name", e.target.value)
                                        }
                                        placeholder="Item Name"
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500"
                                    />
                                </td>

                                <td className="p-3">
                                    <input
                                        type="number"
                                        min="1"
                                        placeholder="Qty"
                                        value={item.qty === 0 ? "" : item.qty}
                                        onChange={(e) =>
                                            updateItem(
                                                index,
                                                "qty",
                                                e.target.value === ""
                                                    ? 1
                                                    : Math.max(1, Number(e.target.value))
                                            )
                                        }
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
                                    />
                                </td>

                                <td className="p-3">
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="Enter Price"
                                        value={item.price === 0 ? "" : item.price}
                                        onChange={(e) =>
                                            updateItem(
                                                index,
                                                "price",
                                                e.target.value === ""
                                                    ? 0
                                                    : Math.max(0, Number(e.target.value))
                                            )
                                        }
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
                                    />
                                </td>
                                <td className="p-3">
                                    <select
                                        value={item.gst}
                                        onChange={(e) =>
                                            updateItem(index, "gst", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
                                    >
                                        <option value={0}>0%</option>
                                        <option value={5}>5%</option>
                                        <option value={12}>12%</option>
                                        <option value={18}>18%</option>
                                        <option value={28}>28%</option>
                                    </select>
                                </td>

                                <td className="p-3 text-center">
                                    <button
                                        onClick={() => removeItem(index)}
                                        className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    );
}