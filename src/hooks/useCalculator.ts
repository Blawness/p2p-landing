"use client";

import { useMemo, useState } from "react";
import {
  calculateLoan,
  LOAN_MAX,
  LOAN_MIN,
  RATE_MAX,
  RATE_MIN,
  TENURE_MAX,
  TENURE_MIN,
  type LoanCalculatorResult,
} from "@/lib/calculations";

export function useCalculator() {
  const [principalAmount, setPrincipalAmount] = useState(LOAN_MIN);
  const [interestRate, setInterestRate] = useState(RATE_MIN);
  const [tenureMonths, setTenureMonths] = useState(TENURE_MIN);

  const result: LoanCalculatorResult = useMemo(
    () => calculateLoan(principalAmount, interestRate, tenureMonths),
    [principalAmount, interestRate, tenureMonths]
  );

  return {
    principalAmount,
    setPrincipalAmount,
    interestRate,
    setInterestRate,
    tenureMonths,
    setTenureMonths,
    result,
    limits: {
      loanMin: LOAN_MIN,
      loanMax: LOAN_MAX,
      rateMin: RATE_MIN,
      rateMax: RATE_MAX,
      tenureMin: TENURE_MIN,
      tenureMax: TENURE_MAX,
    },
  };
}
