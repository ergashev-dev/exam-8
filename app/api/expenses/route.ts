
import { expenses } from "./data";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || ""
    const minAmount = Number(searchParams.get("minAmount")) || 0;
    const maxAmount = Number(searchParams.get("maxAmount")) || Infinity;
    const sort = searchParams.get("sort") || "";
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    

    const limit = 5;

    const filteredExpenses = expenses.filter((expense) => {
        const matchesDescription = expense.description
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesAmount =
            expense.amount >= minAmount &&
            expense.amount <= maxAmount;

        const matchesCategory = !category || expense.category === category

        return matchesDescription && matchesAmount && matchesCategory
    });

    if (sort === "amount-asc") filteredExpenses.sort((a, b) => a.amount - b.amount);
    if (sort === "amount-desc") filteredExpenses.sort((a, b) => b.amount - a.amount);
    if (sort === "description-asc") filteredExpenses.sort((a, b) => a.description.localeCompare(b.description))
    if (sort === "description-desc") filteredExpenses.sort((a, b) => b.description.localeCompare(a.description))

    const total = filteredExpenses.length;
    const totalPages = Math.ceil(total / limit);

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedExpenses = filteredExpenses.slice(start, end);

    return Response.json({
        expenses: paginatedExpenses,
        total,
        page,
        totalPages,
    });
}

export async function POST(request: Request) {
    const body = await request.json();

        const newExpense = {
        ...body,
        id: expenses.length + 1
    };

    expenses.push(newExpense);

    return Response.json({
        message: "Xarajat qo'shildi",
        expense: newExpense
    });
}
