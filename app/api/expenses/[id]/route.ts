import { expenses } from "../data"

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params

    const expense = expenses.find(expense => expense.id === Number(id))

    

    if (!expense) {
        return Response.json({
            message: "Harajat topilmadi!"
        }, { status: 404 })
    }

    return Response.json(expense)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const expense = expenses.find(
    (expense) => expense.id === Number(id)
  );

  if (!expense) {
    return Response.json(
      { message: "Xarajat topilmadi!" },
      { status: 404 }
    );
  }

  expense.description = body.description;
  expense.amount = Number(body.amount);
  expense.category = body.category;
  expense.date = body.date;

  return Response.json({
    message: "Xarajat yangilandi!",
    expense,
  });
}

export async function DELETE(
    request: Request,
    {params} : {params: Promise<{id: string}>}
) {

    const {id} = await params

    const index = expenses.findIndex((expense) => expense.id === Number(id))

    if (index === -1) {
        return Response.json({
            message: `Harajat topilmadi!`
        })
    }
    expenses.splice(index, 1)

    return Response.json({
        message: `Harajat o'chirildi`
    })
}