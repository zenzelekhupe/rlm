import Link from "@/i18n/link";
import { CopyButton } from "@/components/site/copy-button";
import { cx } from "@/components/ui";
import { bankAccount } from "@/content/banking";
import { getI18n } from "@/i18n/server";
import { telHref } from "@/lib/format";

/** The bank details for paying a municipal account. The reference stands apart, so that nobody takes the bank account number for it. */
export async function BankingDetails({ className }: { className?: string }) {
  const { t } = await getI18n();
  const { bank, accountNumber, branchCode, branch, helpPhone } = bankAccount;
  const facts = [[t("Bank"), bank], [t("Account type"), t("Business Current Account")], [t("Branch"), branch]];
  return (
    <section aria-label={t("Banking details")} className={cx("@container", className)}>
      <div className="grid border-2 border-navy-900 bg-white @3xl:grid-cols-[1.1fr_1fr]">
        <div className="bg-navy-900 p-6 text-white sm:p-9">
          <h2 className="text-2xl font-semibold leading-tight">{t("Banking details")}</h2>
          <dl className="mt-6 space-y-6">
            <div>
              <dt className="text-navy-200">{t("Account number")}</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3"><span className="tabular text-4xl font-semibold tracking-wide sm:text-5xl">{accountNumber}</span><CopyButton value={accountNumber} label={t("Copy the account number")} className="bg-gold-400 text-navy-950 hover:bg-white" /></dd>
            </div>
            <div>
              <dt className="text-navy-200">{t("Branch code")}</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3"><span className="tabular text-3xl font-semibold tracking-wide">{branchCode}</span><CopyButton value={branchCode} label={t("Copy the branch code")} className="border border-white/70 hover:bg-white hover:text-navy-950" /></dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col">
          <dl className="divide-y divide-line px-6 py-3 sm:px-9">
            {facts.map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-x-6 py-3.5"><dt className="text-muted">{label}</dt><dd className="font-semibold">{value}</dd></div>)}
          </dl>
          <dl className="grow border-y border-gold-500 bg-gold-100 px-6 py-6 sm:px-9">
            <dt>{t("Reference")}</dt>
            <dd><span className="block text-xl font-semibold leading-snug">{t("Your municipal account number")}</span><span className="mt-1.5 block">{t("It is on your municipal account. Do not use the bank account number as the reference.")}</span></dd>
          </dl>
          <p className="flex flex-wrap items-baseline justify-between gap-x-6 px-6 py-5 sm:px-9"><span className="text-muted">{t("Help with payments")}</span><a href={telHref(helpPhone)} className="tabular text-xl font-semibold text-navy-900 hover:underline">{helpPhone}</a></p>
        </div>
      </div>
    </section>
  );
}

/** The same details for a narrow column, such as the one beside the services on the homepage. */
export async function BankingCard({ className }: { className?: string }) {
  const { t } = await getI18n();
  const { bank, accountNumber, branchCode, branch, helpPhone } = bankAccount;
  const numbers = [[t("Account number"), accountNumber, t("Copy the account number")], [t("Branch code"), branchCode, t("Copy the branch code")]];
  const facts = [[t("Bank"), bank], [t("Account type"), t("Business Current Account")], [t("Branch"), branch]];
  return (
    <section aria-label={t("Banking details")} className={cx("flex flex-col border-t-4 border-gold-500 bg-white shadow-[0_12px_30px_-18px_rgb(7_21_48/0.4)]", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-6 pt-5"><h2 className="text-xl font-semibold leading-tight">{t("Banking details")}</h2><Link href="/pay-account" className="text-link text-[0.9375rem]">{t("How to pay")}</Link></div>
      <dl className="mt-3 divide-y divide-line px-6">
        {numbers.map(([label, value, copy], i) => (
          <div key={label} className="py-2.5"><dt className="text-sm text-muted">{label}</dt><dd className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1"><span className={cx("tabular font-semibold text-navy-900", i ? "text-2xl" : "text-[1.6875rem] leading-tight")}>{value}</span><CopyButton value={value} label={copy} className={i ? "px-3! border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white" : "px-3! border border-gold-400 bg-gold-400 text-navy-950 hover:bg-gold-100"} /></dd></div>
        ))}
      </dl>
      <dl className="mx-6 space-y-1 border-t border-line py-3 text-[0.9375rem]">{facts.map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-x-4"><dt className="text-muted">{label}</dt><dd className="font-semibold">{value}</dd></div>)}</dl>
      <dl className="grow bg-gold-100 px-6 py-3.5 text-[0.9375rem]"><dt className="text-sm">{t("Reference")}</dt><dd><span className="block text-lg font-semibold leading-snug">{t("Your municipal account number")}</span><span className="mt-0.5 block leading-snug">{t("It is on your municipal account. Do not use the bank account number as the reference.")}</span></dd></dl>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 px-6 py-3"><span className="text-[0.9375rem] text-muted">{t("Help with payments")}</span><a href={telHref(helpPhone)} className="tabular font-semibold text-navy-900 underline-offset-4 hover:underline">{helpPhone}</a></p>
    </section>
  );
}
