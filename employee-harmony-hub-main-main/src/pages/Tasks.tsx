import { checklistItems } from "@/lib/mock-data";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useLocalStorage } from "@/hooks/use-local-storage";

export default function Tasks() {
  const [statuses, setStatuses] = useLocalStorage<Record<number, boolean>>(
    "hr_checklist_status",
    Object.fromEntries(checklistItems.map((i) => [i.id, false]))
  );

  const toggle = (id: number) => {
    setStatuses((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const onboarding = checklistItems.filter((i) => i.category === "Onboarding");
  const offboarding = checklistItems.filter((i) => i.category === "Offboarding");

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold">Tasks / Checklist</h2>
      <Section title="Onboarding Checklist" items={onboarding} statuses={statuses} onToggle={toggle} />
      <Section title="Offboarding Checklist" items={offboarding} statuses={statuses} onToggle={toggle} />
    </div>
  );
}

function Section({
  title,
  items,
  statuses,
  onToggle,
}: {
  title: string;
  items: typeof checklistItems;
  statuses: Record<number, boolean>;
  onToggle: (id: number) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-medium">{title}</h3>
      <div className="rounded-lg border bg-card divide-y">
        {items.map((item) => {
          const done = !!statuses[item.id];
          return (
            <div key={item.id} className="flex items-center gap-3 p-4">
              <Checkbox checked={done} onCheckedChange={() => onToggle(item.id)} />
              <span className={done ? "line-through text-muted-foreground" : ""}>
                {item.task}
              </span>
              <Badge variant={done ? "default" : "secondary"} className="ml-auto text-xs">
                {done ? "Completed" : "Pending"}
              </Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
}
