import { Suspense } from "react";
import DashboardContent from "@/modules/dashboard/presentation/components/dashboardContent/DashboardContent.uc";
import DashboardSkeleton from "@/modules/dashboard/presentation/components/dashboardSkeleton/DashboardSkeleton.uc";

/** Panel de inicio. El contenido depende de la sesión, por eso va dentro de <Suspense>. */
export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
