"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Expense {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export default function ExpenseEditForm({
  expense,
}: {
  expense: Expense;
}) {
  const router = useRouter();

  const [description, setDescription] = useState(expense.description);
  const [amount, setAmount] = useState(String(expense.amount));
  const [category, setCategory] = useState(expense.category);
  const [date, setDate] = useState(expense.date);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const res = await fetch(`/api/expenses/${expense.id}`, {
      method: "PATCH",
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
      alert("Xarajat yangilanmadi");
      return;
    }

    router.push(`/expenses/${expense.id}`);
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
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
      >
        O‘zgarishlarni saqlash
      </button>
    </form>
  );
}