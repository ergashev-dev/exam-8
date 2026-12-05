export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />

      <div className="mt-6 h-4 w-64 animate-pulse rounded bg-gray-200" />

      <div className="mt-8 space-y-4">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="h-20 animate-pulse rounded-xl bg-gray-100"
          />
        ))}
      </div>
    </div>
  );
}