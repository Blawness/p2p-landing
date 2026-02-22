/**
 * Loan calculator logic per PRD §4.1
 * principalAmount: 1.000.000 - 50.000.000
 * interestRate: 0.75% - 2% per bulan
 * tenureMonths: 3 - 24 bulan
 */

export interface LoanCalculatorResult {
  principalAmount: number;
  interestRate: number;
  tenureMonths: number;
  monthlyInstallment: number;
  totalInterest: number;
  totalPayment: number;
}

export const LOAN_MIN = 1_000_000;
export const LOAN_MAX = 50_000_000;
export const RATE_MIN = 0.75;
export const RATE_MAX = 2;
export const TENURE_MIN = 3;
export const TENURE_MAX = 24;

/**
 * Hitung angsuran bulanan (flat rate): (Principal + total bunga) / tenure
 * Total bunga = principal * (rate/100) * tenure
 */
export function calculateLoan(
  principalAmount: number,
  interestRatePerMonth: number,
  tenureMonths: number
): LoanCalculatorResult {
  const totalInterest =
    principalAmount * (interestRatePerMonth / 100) * tenureMonths;
  const totalPayment = principalAmount + totalInterest;
  const monthlyInstallment = totalPayment / tenureMonths;

  return {
    principalAmount,
    interestRate: interestRatePerMonth,
    tenureMonths,
    monthlyInstallment: Math.round(monthlyInstallment),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
  };
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
