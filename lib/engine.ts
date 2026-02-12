import { Band, Inputs, LineOut, Outputs, RuleFile, RuleSet } from "./types";

function toMoney(n: number) {
  return Math.round(n * 100) / 100;
}

function annualize(amount: number, period: Inputs["salaryPeriod"], weeks: number, months: number, days: number) {
  if (period === "monthly") return amount * months;
  if (period === "weekly") return amount * weeks;
  if (period === "daily") return amount * days;
  return amount;
}

function baseAmount(annual: number, base: Band["base"], params: any, band: Band, taxable: number) {
  if (base === "taxable") return taxable;
  if (base === "gross") return annual;
  if (base === "cap_kv") {
    const cap = Number(params?.bmg_kv ?? annual);
    return Math.min(annual, cap);
  }
  if (base === "cap_rv") {
    const cap = Number(params?.bmg_rv ?? annual);
    return Math.min(annual, cap);
  }
  if (base === "cap_custom") {
    const cap = band.caps?.[0] ?? annual;
    return Math.min(annual, cap);
  }
  return annual;
}

function sliceByThreshold(base: number, thresholds?: [number, number]) {
  if (!thresholds) return base;
  const [lo, hi] = thresholds;
  return Math.max(0, Math.min(base, hi) - lo);
}

function applyBands(annual: number, rs: RuleSet): { ee: LineOut[]; er: LineOut[] } {
  const itemsEE: LineOut[] = [];
  const itemsER: LineOut[] = [];
  const params = rs.parameters || {};
  const personalAllowance = Number(params.personal_allowance ?? 0);
  const taxable = Math.max(0, annual - personalAllowance);

  for (const b of rs.bands || []) {
    const base = baseAmount(annual, b.base, params, b, taxable);
    const width = sliceByThreshold(base, b.thresholds);
    const amount = toMoney(width * Number(b.rate));
    const line: LineOut = { name: b.name, base: toMoney(base), amount, notes: b.notes };

    if (b.type === "employee_contrib" || b.type === "income_tax" || b.type === "surtax") {
      itemsEE.push(line);
    } else if (b.type === "employer_contrib") {
      itemsER.push(line);
    }
  }
  return { ee: itemsEE, er: itemsER };
}

function applyPayrollFee(annual: number, inputs: Inputs, ee: LineOut[], er: LineOut[]) {
  if (!inputs.payrollFee) return;
  const fee = inputs.payrollFee;
  let feeAnnual = 0;
  if (fee.basis === "percent") {
    feeAnnual = annual * fee.value;
  } else {
    // flat; annualize by fee.period
    if (fee.period === "monthly") feeAnnual = fee.value * inputs.monthsPerYear;
    else if (fee.period === "weekly") feeAnnual = fee.value * inputs.weeksPerYear;
    else if (fee.period === "daily") feeAnnual = fee.value * inputs.daysPerYear;
    else feeAnnual = fee.value;
  }
  const vat = fee.vatRate ? feeAnnual * fee.vatRate : 0;
  const base = toMoney(annual);
  const amt = toMoney(feeAnnual + vat);
  if (fee.payer === "employee") {
    ee.push({ name: "Payroll fee (employee)", base, amount: amt });
  } else {
    const includeVat = !(fee.employerVatReclaimable === true);
    er.push({ name: "Payroll fee (employer)", base, amount: toMoney(feeAnnual + (includeVat ? vat : 0)) });
  }
}

function chooseRuleSet(rule: RuleFile, region?: string): RuleSet {
  if (region && rule.regions?.[region]) return rule.regions[region].ruleSet;
  if (rule.ruleSet) return rule.ruleSet;
  // fallback empty ruleset
  return { bands: [] };
}

export function compute(inputs: Inputs, rule: RuleFile): Outputs {
  const annualGross = annualize(inputs.salaryAmount, inputs.salaryPeriod, inputs.weeksPerYear, inputs.monthsPerYear, inputs.daysPerYear);
  const rs = chooseRuleSet(rule, inputs.region);
  const { ee, er } = applyBands(annualGross, rs);

  // payroll fee
  applyPayrollFee(annualGross, inputs, ee, er);

  const sum = (arr: LineOut[]) => toMoney(arr.reduce((a,b)=>a + b.amount, 0));
  const totalEE = sum(ee);
  const gross = toMoney(annualGross);
  const net = toMoney(gross - totalEE);
  const totalER = toMoney(gross + sum(er));

  // scale result for target period display only
  let scale = 1;
  if (inputs.outputPeriod === "monthly") scale = 1/inputs.monthsPerYear;
  else if (inputs.outputPeriod === "weekly") scale = 1/inputs.weeksPerYear;
  else if (inputs.outputPeriod === "daily") scale = 1/inputs.daysPerYear;

  return {
    employee: ee,
    employer: er,
    totals: { gross, employee: totalEE, employer: totalER - gross, net, employerTotal: totalER },
    scaled: { gross: toMoney(gross*scale), net: toMoney(net*scale), employerTotal: toMoney(totalER*scale) }
  };
}
