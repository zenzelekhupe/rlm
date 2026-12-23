/**
 * The bank account for paying municipal accounts. A wrong digit sends money of residents to someone else.
 * Keep the numbers as text, because they start with a zero, and compare them with a letter from the municipality before any change.
 * They are kept here and not in the translations, so that every language shows the same numbers.
 */
export const bankAccount = {
  bank: "Standard Bank",
  accountNumber: "033054657",
  branchCode: "017045",
  branch: "Rustenburg",
  helpPhone: "014 590 3477",
} as const;
