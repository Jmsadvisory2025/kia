import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount))
}

export function formatLakhs(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`
  }
  return `₹${(amount / 100000).toFixed(2)} Lakh`
}

export interface EMIBreakdown {
  emi: number
  totalInterest: number
  totalPayable: number
}

export function calculateEMI(
  principal: number,
  annualRate: number,
  tenureMonths: number,
): EMIBreakdown {
  if (principal <= 0 || tenureMonths <= 0) {
    return { emi: 0, totalInterest: 0, totalPayable: 0 }
  }
  const monthlyRate = annualRate / 12 / 100
  if (monthlyRate === 0) {
    const emi = principal / tenureMonths
    return { emi, totalInterest: 0, totalPayable: principal }
  }
  const factor = Math.pow(1 + monthlyRate, tenureMonths)
  const emi = (principal * monthlyRate * factor) / (factor - 1)
  const totalPayable = emi * tenureMonths
  const totalInterest = totalPayable - principal
  return {
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
  }
}
