export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", children: [
    { label: "About the municipality", href: "/about" },
    { label: "Mayor and political leadership", href: "/about/leadership" },
    { label: "Municipal Manager and directors", href: "/about/municipal-manager" },
    { label: "Council and ward councillors", href: "/about/council" },
    { label: "Development projects", href: "/projects" },
    { label: "Business and investment", href: "/business" },
    { label: "Tourism and attractions", href: "/tourism" },
    { label: "Plan your visit", href: "/tourism/plan-your-visit" },
    { label: "Photo gallery", href: "/gallery" },
  ] },
  { label: "Municipal Services", href: "/services", children: [
    { label: "All services", href: "/services" },
    { label: "Customer care", href: "/customer-care" },
    { label: "Report a problem", href: "/customer-care/report" },
    { label: "Track a complaint", href: "/customer-care/track" },
    { label: "Service alerts", href: "/service-alerts" },
    { label: "Libraries", href: "/libraries" },
    { label: "Halls, parks and other facilities", href: "/facilities" },
  ] },
  { label: "Departments", href: "/departments" },
  { label: "Tenders", href: "/tenders", children: [
    { label: "Current tenders", href: "/tenders" },
    { label: "Awarded bids", href: "/tenders/archive?category=bid_award" },
    { label: "Tender archive", href: "/tenders/archive" },
  ] },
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
    { label: "Council minutes", href: "/documents?category=council_document" },
    { label: "Policies", href: "/documents?category=policy" },
    { label: "By-laws", href: "/documents?category=by_law" },
    { label: "Application forms", href: "/documents?category=form" },
  ] },
  { label: "Contact", href: "/contact", children: [
    { label: "Contact us", href: "/contact" },
    { label: "Contact directory", href: "/contact/directory" },
    { label: "Emergency numbers", href: "/contact#emergency" },
  ] },
];

/** The top-level item that a page belongs to, for the active state. */
export function activeSection(pathname: string) {
  if (pathname === "/") return "/";
  const match = navigation
    .filter((n) => n.href !== "/")
    .find((n) => [n.href, ...(n.children ?? []).map((c) => c.href.split("?")[0])].some((h) => pathname === h || pathname.startsWith(`${h}/`)));
  return match?.href ?? null;
}
