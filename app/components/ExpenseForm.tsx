
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ExpenseForm() {
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Oziq-ovqat");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        description,
        amount: Number(amount),
        category,
        date,
      }),
    });

    if (!res.ok) {
  alert("Xarajat qo‘shilmadi");
  return;
}

router.push("/expenses");
router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        required
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Xarajat nomi"
        className="w-full rounded-lg border px-4 py-3"
      />

      <input
        required
        type="number"
        min="1"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Summa"
        className="w-full rounded-lg border px-4 py-3"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full rounded-lg border px-4 py-3"
      >
        <option>Oziq-ovqat</option>
        <option>Transport</option>
        <option>Kommunal</option>
      </select>

      <input
        required
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full rounded-lg border px-4 py-3"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
      >
        Xarajatni saqlash
      </button>
    </form>
  );
}
