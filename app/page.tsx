import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6">
      <h1 className="text-4xl font-bold text-gray-900">
        Xarajatlaringizni boshqaring
      </h1>

      <p className="mt-4 max-w-xl text-gray-500">
        Barcha kundalik xarajatlaringizni bir joyda saqlang,
        kuzating va nazorat qiling.
      </p>

      <Link
        href="/expenses"
        className="mt-8 w-fit rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Xarajatlarni ko‘rish
      </Link>
    </main>
  );
}