import Link from "next/link";
import DeleteExpense from "@/app/components/DeleteExpense";

interface Expense {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export default async function ExpenseDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/expenses/${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="text-xl font-bold">
          Xarajat topilmadi
        </h1>

        <Link
          href="/expenses"
          className="mt-4 inline-block text-blue-600"
        >
          ← Xarajatlarga qaytish
        </Link>
      </div>
    );
  }

  const expense: Expense = await res.json();

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Link href="/expenses" className="text-blue-600">
        ← Xarajatlarga qaytish
      </Link>

      <div className="mt-6 rounded-xl border p-6">
        <h1 className="text-2xl font-bold">
          {expense.description}
        </h1>

        <p className="mt-4 text-gray-500">
          Kategoriya: {expense.category}
        </p>

        <p className="mt-2 text-gray-500">
          Sana: {expense.date}
        </p>

        <p className="mt-5 text-2xl font-bold">
          {new Intl.NumberFormat("uz-UZ").format(expense.amount)} so‘m
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/expenses/edit/${expense.id}`}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Tahrirlash
          </Link>

          <DeleteExpense id={expense.id} />
        </div>
      </div>
    </div>
  );
}