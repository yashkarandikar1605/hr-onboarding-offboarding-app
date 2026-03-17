import { onboardingEmployees } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export default function Onboarding() {
  const [statuses, setStatuses] = useLocalStorage<Record<number, boolean>>(
    "hr_onboarding_status",
    Object.fromEntries(onboardingEmployees.map((e) => [e.id, false]))
  );

  const toggle = (id: number) => {
    setStatuses((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Onboarding Status</h2>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">Done</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joining Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {onboardingEmployees.map((emp) => {
              const completed = !!statuses[emp.id];
              return (
                <TableRow key={emp.id}>
                  <TableCell>
                    <Checkbox
                      checked={completed}
                      onCheckedChange={() => toggle(emp.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{emp.name}</TableCell>
                  <TableCell>{emp.role}</TableCell>
                  <TableCell>{emp.joiningDate}</TableCell>
                  <TableCell>
                    <Badge variant={completed ? "default" : "secondary"}>
                      {completed ? "Completed" : "Pending"}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
