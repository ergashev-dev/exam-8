"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ExpenseFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.set("page", "1");

    router.push(`/expenses?${params.toString()}`);
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
      <input
        type="text"
        placeholder="Xarajat qidirish..."
        defaultValue={searchParams.get("search") || ""}
        onChange={(e) => updateFilter("search", e.target.value)}
        className="rounded-lg border px-4 py-3"
      />

      <select
        defaultValue={searchParams.get("category") || ""}
        onChange={(e) => updateFilter("category", e.target.value)}
        className="rounded-lg border px-4 py-3"
      >
        <option value="">Barcha kategoriyalar</option>
        <option value="Oziq-ovqat">Oziq-ovqat</option>
        <option value="Transport">Transport</option>
        <option value="Kommunal">Kommunal</option>
      </select>

      <select
        defaultValue={searchParams.get("sort") || ""}
        onChange={(e) => updateFilter("sort", e.target.value)}
        className="rounded-lg border px-4 py-3"
      >
        <option value="">Saralash</option>
        <option value="amount-asc">Arzonidan qimmatiga</option>
        <option value="amount-desc">Qimmatidan arzonga</option>
        <option value="description-asc">Nomi: A-Z</option>
        <option value="description-desc">Nomi: Z-A</option>
        <option value="date-desc">Yangi sanadan</option>
        <option value="date-asc">Eski sanadan</option>
      </select>

      <input
        type="number"
        placeholder="Minimal summa"
        defaultValue={searchParams.get("minAmount") || ""}
        onChange={(e) => updateFilter("minAmount", e.target.value)}
        className="rounded-lg border px-4 py-3"
      />

      <input
        type="number"
        placeholder="Maksimal summa"
        defaultValue={searchParams.get("maxAmount") || ""}
        onChange={(e) => updateFilter("maxAmount", e.target.value)}
        className="rounded-lg border px-4 py-3"
      />
    </div>
  );
}