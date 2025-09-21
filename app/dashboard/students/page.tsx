import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import StudentDashboard from "@/components/dashboard/student-dashboard";

export default function StudentsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <StudentDashboard />
      </DashboardLayout>
    </ProtectedRoute>
  );
}
