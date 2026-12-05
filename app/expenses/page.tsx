import ExpenseFilters from "../components/ExpenseFilters";
import ExpenseList from "../components/ExpenseList";
import Pagination from "../components/Pagination";

interface Expense {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export default async function ExpensesPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    category?: string;
    minAmount?: string;
    maxAmount?: string;
    sort?: string;
    page?: string;
  }>;
}) {
  const {
    search = "",
    category = "",
    minAmount = "",
    maxAmount = "",
    sort = "",
    page = "1",
  } = await searchParams;

  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (category) params.set("category", category);
  if (minAmount) params.set("minAmount", minAmount);
  if (maxAmount) params.set("maxAmount", maxAmount);
  if (sort) params.set("sort", sort);
  params.set("page", page);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/expenses?${params.toString()}`,
    { cache: "no-store" }
  );

  const data: {
    expenses: Expense[];
    total: number;
    page: number;
    totalPages: number;
  } = await res.json();

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Xarajatlar</h1>
          <p className="mt-2 text-gray-500">
            Xarajatlaringizni boshqaring
          </p>
        </div>

        <a
          href="/expenses/add"
          className="rounded-lg bg-blue-600 px-4 py-3 text-white"
        >
          + Xarajat qo‘shish
        </a>
      </div>

      <ExpenseFilters />

      <p className="my-5 text-sm text-gray-500">
        Jami: {data.total} ta xarajat
      </p>

      <ExpenseList expenses={data.expenses} />

      <Pagination
        page={data.page}
        totalPages={data.totalPages}
      />
    </section>
  );
}