"use client";

import React from "react";
import { currencyOptions, fmtMoney } from "../lib/format";
import { convertCurrency } from "../lib/rates";

interface CurrencySelectorProps {
  baseAmount: number; // total payroll in base currency (from rule.currency)
  selectedCurrency: string; // currently selected currency
  onCurrencyChange: (code: string) => void; // callback to update currency in parent
  baseCurrency?: string; // optional, default to "USD"
}

export default function CurrencySelector({
  baseAmount,
  selectedCurrency,
  onCurrencyChange,
  baseCurrency = "USD",
}: CurrencySelectorProps) {
  const convertedAmount = convertCurrency(baseAmount, baseCurrency, selectedCurrency);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "15px", flexWrap: "wrap", marginBottom: "20px" }}>
      <label style={{ fontWeight: 500 }}>Select Currency:</label>
      <select
        value={selectedCurrency}
        onChange={(e) => onCurrencyChange(e.target.value)}
        style={{ padding: "6px", borderRadius: "6px", border: "1px solid #ccc" }}
      >
        {currencyOptions.map((c) => (
          <option key={c.code} value={c.code}>
            {c.symbol} - {c.country}
          </option>
        ))}
      </select>

      <span style={{ fontWeight: 600, fontSize: "18px" }}>
        {fmtMoney(convertedAmount, selectedCurrency)}
      </span>
    </div>
  );
}