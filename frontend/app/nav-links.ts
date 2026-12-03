export interface NavLink {
  href: string;
  label: string;
}

// Shared between the desktop header and the mobile menu so the two
// stay in sync automatically instead of needing the same links typed
// out twice.
export const primaryNavLinks: NavLink[] = [
  { href: "/sat", label: "SAT Prep" },
  { href: "/ielts", label: "IELTS" },
  { href: "/universities", label: "Universities" },
  { href: "/community", label: "Community" },
];
