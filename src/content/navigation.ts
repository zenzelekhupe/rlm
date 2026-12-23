import { msg } from "@/i18n/translate";

export type NavItem = { label: string; href: string; children?: { label: string; href: string; keywords?: string }[] };

export const navigation: NavItem[] = [
  { label: msg("Home"), href: "/" },
  { label: msg("About Us"), href: "/about", children: [
    { label: msg("About the municipality"), href: "/about" },
    { label: msg("Mayor and political leadership"), href: "/about/leadership" },
    { label: msg("Municipal Manager and directors"), href: "/about/municipal-manager" },
    { label: msg("Council and ward councillors"), href: "/about/council" },
    { label: msg("Development projects"), href: "/projects" },
    { label: msg("Business and investment"), href: "/business" },
    { label: msg("Tourism and attractions"), href: "/tourism" },
    { label: msg("Plan your visit"), href: "/tourism/plan-your-visit" },
    { label: msg("Photo gallery"), href: "/gallery" },
  ] },
  { label: msg("Municipal Services"), href: "/services", children: [
    { label: msg("All services"), href: "/services" },
    // The keywords help the search in every language.
    { label: msg("Pay your account"), href: "/pay-account", keywords: "bank banking details payment eft standard bank account number branch code reference municipal banka tuelo duela betaal betaling bankbesonderhede hlawula intlawulo ibhanki" },
    { label: msg("Customer care"), href: "/customer-care" },
    { label: msg("Report a problem"), href: "/customer-care/report" },
    { label: msg("Track a complaint"), href: "/customer-care/track" },
    { label: msg("Service alerts"), href: "/service-alerts" },
    { label: msg("Libraries"), href: "/libraries" },
    { label: msg("Halls, parks and other facilities"), href: "/facilities" },
  ] },
  { label: msg("Departments"), href: "/departments" },
  { label: msg("Tenders"), href: "/tenders", children: [
    { label: msg("Current tenders"), href: "/tenders" },
    { label: msg("Awarded bids"), href: "/tenders/archive?category=bid_award" },
    { label: msg("Tender archive"), href: "/tenders/archive" },
  ] },
  { label: msg("Vacancies"), href: "/vacancies" },
  { label: msg("News & Notices"), href: "/news", children: [
    { label: msg("News and announcements"), href: "/news" },
    { label: msg("Public notices"), href: "/notices" },
    { label: msg("Public participation"), href: "/participation" },
  ] },
  { label: msg("Documents"), href: "/documents", children: [
    { label: msg("All municipal documents"), href: "/documents" },
    { label: msg("Integrated Development Plan"), href: "/idp" },
    { label: msg("Budgets and annual reports"), href: "/budgets-and-reports" },
    { label: msg("Council minutes"), href: "/documents?category=council_document" },
    { label: msg("Policies"), href: "/documents?category=policy" },
    { label: msg("By-laws"), href: "/documents?category=by_law" },
    { label: msg("Application forms"), href: "/documents?category=form" },
  ] },
  { label: msg("Contact"), href: "/contact", children: [
    { label: msg("Contact us"), href: "/contact" },
    { label: msg("Contact directory"), href: "/contact/directory" },
    { label: msg("Emergency numbers"), href: "/contact#emergency" },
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
