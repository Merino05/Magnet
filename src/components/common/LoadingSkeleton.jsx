export default function LoadingSkeleton({ rows = 3 }) {
  return (
    <div aria-busy="true" className="mx-auto max-w-6xl space-y-3 p-4">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-16 animate-pulse rounded-xl bg-soft" />
      ))}
    </div>
  );
}
