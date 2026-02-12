export type BandType = "income_tax" | "employee_contrib" | "employer_contrib" | "surtax";
export type BandBase = "gross" | "taxable" | "cap_kv" | "cap_rv" | "cap_custom";

export interface Band {
  type: BandType;
  name: string;
  base: BandBase;
  rate: number;
  thresholds?: [number, number];
  caps?: [number];
  notes?: string;
}

export interface RuleSet {
  parameters?: Record<string, number | string>;
  bands: Band[];
}

export interface RuleFile {
  country: string;
  currency: string;
  tax_year: string;
  sources?: { title: string; url?: string; }[];
  ruleSet?: RuleSet;
  regions?: Record<string, { ruleSet: RuleSet }>;
}

export type PayrollFee = {
  payer: "employee"|"employer";
  basis: "flat"|"percent";
  value: number;
  period: "annual"|"monthly"|"weekly"|"daily";
  vatRate?: number;
  employerVatReclaimable?: boolean;
}

export type Inputs = {
  country: string;
  region?: string;
  salaryAmount: number;
  salaryPeriod: "annual"|"monthly"|"weekly"|"daily";
  outputPeriod: "annual"|"monthly"|"weekly"|"daily";
  weeksPerYear: number; monthsPerYear: number; daysPerYear: number;
  maritalStatus: "single"|"married"|"head";
  payrollFee?: PayrollFee;
}

export type LineOut = { name: string; base: number; amount: number; notes?: string };
export type Outputs = {
  employee: LineOut[];
  employer: LineOut[];
  totals: { gross: number; employee: number; employer: number; net: number; employerTotal: number };
  scaled: { gross: number; net: number; employerTotal: number };
}
export type CurrencyOption = {
  country: string;
  code: string;   // e.g. "USD"
  symbol: string; // e.g. "$"
};