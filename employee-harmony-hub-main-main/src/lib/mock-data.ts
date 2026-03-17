export interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
}

export interface OnboardingEmployee {
  id: number;
  name: string;
  role: string;
  joiningDate: string;
}

export interface OffboardingEmployee {
  id: number;
  name: string;
  exitDate: string;
}

export interface ChecklistItem {
  id: number;
  task: string;
  category: "Onboarding" | "Offboarding";
}

export const employees: Employee[] = [
  { id: 1, name: "Aarav Sharma", role: "Software Engineer", department: "Engineering", email: "aarav@company.com" },
  { id: 2, name: "Priya Verma", role: "Product Manager", department: "Product", email: "priya@company.com" },
  { id: 3, name: "Rohan Gupta", role: "UX Designer", department: "Design", email: "rohan@company.com" },
  { id: 4, name: "Sneha Iyer", role: "HR Specialist", department: "Human Resources", email: "sneha@company.com" },
  { id: 5, name: "Aditya Singh", role: "Data Analyst", department: "Analytics", email: "aditya@company.com" },
  { id: 6, name: "Meera Patel", role: "DevOps Engineer", department: "Engineering", email: "meera@company.com" },
  { id: 7, name: "Vikram Nair", role: "Marketing Lead", department: "Marketing", email: "vikram@company.com" },
  { id: 8, name: "Ananya Reddy", role: "QA Engineer", department: "Engineering", email: "ananya@company.com" },
];

export const onboardingEmployees: OnboardingEmployee[] = [
  { id: 1, name: "Aarav Sharma", role: "Software Engineer", joiningDate: "2026-03-20" },
  { id: 2, name: "Priya Verma", role: "Product Manager", joiningDate: "2026-03-15" },
  { id: 3, name: "Aditya Singh", role: "Data Analyst", joiningDate: "2026-03-25" },
  { id: 4, name: "Meera Patel", role: "DevOps Engineer", joiningDate: "2026-03-10" },
];

export const offboardingEmployees: OffboardingEmployee[] = [
  { id: 1, name: "Vikram Nair", exitDate: "2026-03-30" },
  { id: 2, name: "Ananya Reddy", exitDate: "2026-04-05" },
  { id: 3, name: "Rohan Gupta", exitDate: "2026-03-18" },
];

export const checklistItems: ChecklistItem[] = [
  { id: 1, task: "Complete employment paperwork", category: "Onboarding" },
  { id: 2, task: "Set up workstation and equipment", category: "Onboarding" },
  { id: 3, task: "Create email and system accounts", category: "Onboarding" },
  { id: 4, task: "Schedule orientation meeting", category: "Onboarding" },
  { id: 5, task: "Assign mentor/buddy", category: "Onboarding" },
  { id: 6, task: "Provide company handbook", category: "Onboarding" },
  { id: 7, task: "Return company equipment", category: "Offboarding" },
  { id: 8, task: "Revoke system access", category: "Offboarding" },
  { id: 9, task: "Conduct exit interview", category: "Offboarding" },
  { id: 10, task: "Process final paycheck", category: "Offboarding" },
  { id: 11, task: "Transfer knowledge/documents", category: "Offboarding" },
  { id: 12, task: "Return ID badge and keys", category: "Offboarding" },
];
