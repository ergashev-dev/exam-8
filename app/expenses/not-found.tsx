import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-7xl font-bold text-blue-600">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold">
        Xarajat topilmadi
      </h2>

      <p className="mt-2 text-gray-500">
        Siz qidirayotgan xarajat mavjud emas yoki o‘chirilgan.
      </p>

      <Link
        href="/expenses"
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white"
      >
        Xarajatlarga qaytish
      </Link>
    </div>
  );
}