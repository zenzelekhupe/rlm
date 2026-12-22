export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", children: [
    { label: "About the municipality", href: "/about" },
    { label: "Mayor and political leadership", href: "/about/leadership" },
    { label: "Municipal Manager", href: "/about/municipal-manager" },
    { label: "Council and ward councillors", href: "/about/council" },
    { label: "Development projects", href: "/projects" },
    { label: "Tourism and attractions", href: "/tourism" },
    { label: "Business and investment", href: "/business" },
  ] },
  { label: "Municipal Services", href: "/services", children: [
    { label: "All services", href: "/services" },
    { label: "Customer care", href: "/customer-care" },
    { label: "Report a problem", href: "/customer-care/report" },
    { label: "Track a complaint", href: "/customer-care/track" },
    { label: "Service alerts", href: "/service-alerts" },
  ] },
  { label: "Departments", href: "/departments" },
  { label: "Tenders", href: "/tenders" },
  { label: "Vacancies", href: "/vacancies" },
  { label: "News & Notices", href: "/news", children: [
    { label: "News and announcements", href: "/news" },
    { label: "Public notices", href: "/notices" },
    { label: "Public participation", href: "/participation" },
  ] },
  { label: "Documents", href: "/documents", children: [
    { label: "All municipal documents", href: "/documents" },
    { label: "Integrated Development Plan", href: "/idp" },
    { label: "Budgets and annual reports", href: "/budgets-and-reports" },
    { label: "Policies", href: "/documents?category=policy" },
    { label: "By-laws", href: "/documents?category=by_law" },
  ] },
  { label: "Contact", href: "/contact" },
];

/** The top-level item that a page belongs to, for the active state. */
export function activeSection(pathname: string) {
  if (pathname === "/") return "/";
  const match = navigation
    .filter((n) => n.href !== "/")
    .find((n) => [n.href, ...(n.children ?? []).map((c) => c.href.split("?")[0])].some((h) => pathname === h || pathname.startsWith(`${h}/`)));
  return match?.href ?? null;
}
