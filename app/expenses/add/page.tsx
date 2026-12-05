import ExpenseForm from "../../components/ExpenseForm";
import Link from "next/link";

export default function AddExpensePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link href="/expenses" className="text-blue-600">
        ← Orqaga
      </Link>

      <h1 className="mb-6 mt-5 text-3xl font-bold">
        Yangi xarajat
      </h1>

      <ExpenseForm />
    </div>
  );
}