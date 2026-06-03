export default function LoadingSkeleton() {
  return (
    <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="glass-panel h-40 animate-pulse rounded-3xl bg-white/5 shadow-soft" />
      ))}
    </div>
  );
}

