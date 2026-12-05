import Link from "next/link";
import ExpenseEditForm from "../../../components/ExpenseEditForm";

export default async function EditExpensePage({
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
    return <h1 className="p-10">Xarajat topilmadi</h1>;
  }

  const expense = await res.json();

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link href={`/expenses/${id}`} className="text-blue-600">
        ← Orqaga
      </Link>

      <h1 className="mb-6 mt-5 text-3xl font-bold">
        Xarajatni tahrirlash
      </h1>

      <ExpenseEditForm expense={expense} />
    </div>
  );
}