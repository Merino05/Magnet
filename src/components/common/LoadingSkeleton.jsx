// export default function LoadingSkeleton({ rows = 3 }) {
//   return (
//     <div aria-busy="true" className="mx-auto max-w-6xl space-y-3 p-4">
//       {Array.from({ length: rows }, (_, i) => (
//         <div key={i} className="h-16 animate-pulse rounded-xl bg-soft" />
//       ))}
//     </div>
//   );
// }
import NewtonsCradleLoader from "../ui/newtons-cradle-loader";

export default function LoadingSkeleton({ full = false }) {
  return (
    <div
      aria-busy="true"
      className={`grid place-items-center px-4 ${
        full ? "fixed inset-0 z-50 bg-surface/90 backdrop-blur-xs" : "min-h-[55vh]"
      }`}
    >
      <NewtonsCradleLoader size={56} />
    </div>
  );
}