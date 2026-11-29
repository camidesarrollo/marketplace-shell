import type React from "react";

/** Esqueleto del panel mientras se resuelven la sesión y el resumen. */
const DashboardSkeleton: React.FC = (): React.ReactElement => {
  const bar = "animate-pulse rounded-full bg-surface-container-high";
  return (
    <div role="status" aria-label="Cargando tu panel" className="space-y-8">
      <div className="space-y-3">
        <div className={`${bar} h-3 w-24`} />
        <div className={`${bar} h-8 w-64`} />
        <div className={`${bar} h-4 w-full max-w-md`} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="space-y-3 rounded-2xl bg-surface-container-lowest p-5 shadow-level-1">
            <div className={`${bar} h-3 w-28`} />
            <div className={`${bar} h-7 w-20`} />
            <div className={`${bar} h-3 w-36`} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 rounded-2xl bg-surface-container-lowest p-6 shadow-level-1 lg:col-span-2">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="h-10 w-10 animate-pulse rounded-xl bg-surface-container-high" />
              <div className="flex-1 space-y-2">
                <div className={`${bar} h-3 w-1/2`} />
                <div className={`${bar} h-3 w-1/3`} />
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-18 animate-pulse rounded-2xl bg-surface-container-lowest shadow-level-1" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
