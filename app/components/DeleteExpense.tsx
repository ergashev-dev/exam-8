"use client";

import { useRouter } from "next/navigation";

export default function DeleteExpense({ id }: { id: number }) {
  const router = useRouter();

  async function handleDelete() {
    const confirmed = confirm("Xarajatni o‘chirmoqchimisiz?");

    if (!confirmed) return;

    const res = await fetch(`/api/expenses/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      router.push("/expenses");
      router.refresh();
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="mt-4 rounded-lg bg-red-600 px-5 py-3 text-white hover:bg-red-700"
    >
      Xarajatni o‘chirish
    </button>
  );
}