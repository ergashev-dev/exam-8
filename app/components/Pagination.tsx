
"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface Props {
  page: number;
  totalPages: number;
}

export default function Pagination({ page, totalPages }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function changePage(newPage: number) {
  const params = new URLSearchParams(searchParams.toString());

  params.set("page", String(newPage));

  router.push(`/expenses?${params.toString()}`);
}

  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <button
        disabled={page <= 1}
        onClick={() => changePage(page - 1)}
        className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
      >
        Oldingi
      </button>

      <span className="text-sm text-gray-600">
        {page} / {totalPages}
      </span>

      <button
        disabled={page >= totalPages}
        onClick={() => changePage(page + 1)}
        className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
      >
        Keyingi
      </button>
    </div>
  );
}
