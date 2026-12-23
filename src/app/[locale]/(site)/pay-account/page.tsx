import Link from "@/i18n/link";
import { BankingDetails } from "@/components/site/banking-details";
import { PageHeader } from "@/components/ui";
import { bankAccount } from "@/content/banking";
import { telHref } from "@/lib/format";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Pay your municipal account", "Bank account number, branch code and reference for paying your municipal account.");

const steps = [
  msg("Choose a bank payment in your banking app, or go to your bank."),
  msg("Enter the account number and branch code from this page. Include the zero at the front and check every digit."),
  msg("Enter your own municipal account number as the reference, so that the payment can be matched to your account."),
  msg("Keep your proof of payment."),
];

export default async function PayAccountPage() {
  const { t, rich } = await getI18n();
  return (
    <>
      <PageHeader title={t("Pay your municipal account")} crumbs={[{ label: t("Municipal services"), href: "/services" }, { label: t("Pay your municipal account") }]} intro={t("Pay into the bank account below and use your own municipal account number as the reference.")} />
      <div className="wrap mt-8">
        <BankingDetails />
        <div className="mt-16 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <section>
            <h2 className="text-3xl font-semibold">{t("How to pay")}</h2>
            <ol className="mt-7 max-w-[44rem] space-y-5">{steps.map((s, i) => <li key={s} className="flex gap-5"><span aria-hidden className="tabular grid size-9 shrink-0 place-items-center rounded-full bg-navy-900 font-semibold text-white">{i + 1}</span><p className="pt-1 text-lg">{t(s)}</p></li>)}</ol>
          </section>
          <aside className="space-y-8 self-start">
            <div className="border-l-4 border-danger bg-danger-soft p-6">
              <h2 className="text-xl font-semibold">{t("Protect yourself from fraud")}</h2>
              <p className="mt-2">{rich("If a message or caller gives you a different bank account, do not pay. Phone <a>{number}</a> first.", { a: (x) => <a href={telHref(bankAccount.helpPhone)} className="tabular text-link whitespace-nowrap">{x}</a> }, { number: bankAccount.helpPhone })}</p>
            </div>
            <ul className="border-t border-line">{[[msg("Account and billing questions"), "/services/accounts"], [msg("Arrange to pay off arrears"), "/services/payment-arrangements"]].map(([label, href]) => <li key={href} className="border-b border-line"><Link href={href} className="block py-3 font-semibold text-navy-800 decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{t(label)}</Link></li>)}</ul>
          </aside>
        </div>
      </div>
    </>
  );
}
