import { offboardingEmployees } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export default function Offboarding() {
  const [statuses, setStatuses] = useLocalStorage<Record<number, boolean>>(
    "hr_offboarding_status",
    Object.fromEntries(offboardingEmployees.map((e) => [e.id, false]))
  );

  const toggle = (id: number) => {
    setStatuses((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Offboarding Status</h2>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">Done</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Exit Date</TableHead>
              <TableHead>Clearance Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {offboardingEmployees.map((emp) => {
              const cleared = !!statuses[emp.id];
              return (
                <TableRow key={emp.id}>
                  <TableCell>
                    <Checkbox
                      checked={cleared}
                      onCheckedChange={() => toggle(emp.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{emp.name}</TableCell>
                  <TableCell>{emp.exitDate}</TableCell>
                  <TableCell>
                    <Badge variant={cleared ? "default" : "secondary"}>
                      {cleared ? "Cleared" : "Pending"}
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
