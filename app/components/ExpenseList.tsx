import Link from "next/link";

interface Expense {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export default function ExpenseList({
  expenses,
}: {
  expenses: Expense[];
}) {
  if (expenses.length === 0) {
    return <p className="py-10 text-center text-gray-500">Xarajatlar topilmadi</p>;
  }

  return (
    <div className="mt-4 divide-y rounded-xl border">
      {expenses.map((expense) => (
        <Link
          key={expense.id}
          href={`/expenses/${expense.id}`}
          className="flex items-center justify-between p-5 hover:bg-gray-50"
        >
          <div>
            <h3 className="font-semibold">{expense.description}</h3>
            <p className="mt-1 text-sm text-gray-500">
              {expense.category} · {expense.date}
            </p>
          </div>

          <p className="font-semibold">
            {new Intl.NumberFormat("uz-UZ").format(expense.amount)} so‘m
          </p>
        </Link>
      ))}
    </div>
  );
}