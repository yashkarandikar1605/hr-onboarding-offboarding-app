import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserPlus, UserMinus } from "lucide-react";
import { employees, onboardingEmployees, offboardingEmployees } from "@/lib/mock-data";
import { useLocalStorage } from "@/hooks/use-local-storage";

export default function Dashboard() {
  const [onboardingStatuses] = useLocalStorage<Record<number, boolean>>(
    "hr_onboarding_status",
    Object.fromEntries(onboardingEmployees.map((e) => [e.id, false]))
  );

  const pendingOnboarding = onboardingEmployees.filter((e) => !onboardingStatuses[e.id]).length;

  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: Users,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Onboarding",
      value: pendingOnboarding,
      icon: UserPlus,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      title: "Offboarding",
      value: offboardingEmployees.length,
      icon: UserMinus,
      color: "text-warning",
      bg: "bg-warning/10",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {s.title}
              </CardTitle>
              <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${s.bg}`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
