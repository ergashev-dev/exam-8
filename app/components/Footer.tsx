export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
        <div>
          <h2 className="font-semibold text-gray-900">
            Xarajatchi
          </h2>
          <p className="text-sm text-gray-500">
            Xarajatlaringizni nazorat qiling, moliyangizni boshqaring.
          </p>
        </div>

        <p className="text-sm text-gray-400">
          © 2026 Expense Tracker. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
}