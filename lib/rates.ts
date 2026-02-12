// lib/rates.ts
export const exchangeRates: Record<string, number> = {
    USD: 1,       // base currency
    EUR: 0.92,
    GBP: 0.80,
    INR: 83,
    JPY: 145,
    AUD: 1.5,
    CAD: 1.35,
    CHF: 0.92,
    // Add more currencies here
  };
  
  // Function to convert currency
  export function convertCurrency(amount: number, from: string, to: string) {
    const fromRate = exchangeRates[from] ?? 1;
    const toRate = exchangeRates[to] ?? 1;
    return (amount / fromRate) * toRate;
  }