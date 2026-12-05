import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-gray-900">
          Expense<span className="text-blue-600">Flow</span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="transition hover:text-blue-600">
            Bosh sahifa
          </Link>

          <a href="/expenses" className="transition hover:text-blue-600">
            Xarajatlar
          </a>
        </div>
      </nav>
    </header>
  );
}