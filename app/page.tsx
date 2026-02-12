"use client";

import { useEffect, useMemo, useState } from "react";
import { RuleFile, Inputs, Outputs } from "@/lib/types";
import { compute } from "@/lib/engine";
import { fmtMoney, currencyOptions } from "@/lib/format";
import { convertCurrency } from "@/lib/rates";
import ExpandableRow from "../components/ExpandableRow";

type RuleChoice = { label: string; code: string; data: RuleFile };
type CalculationMode = "gross" | "net" | "employer";
type Period = "monthly" | "annual";
type CurrencyDisplay = "local" | "billing";

export default function Page() {
  const [choices, setChoices] = useState<RuleChoice[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [rule, setRule] = useState<RuleFile | null>(null);
  const [region, setRegion] = useState<string>("");
  const [salaryAmount, setSalaryAmount] = useState<number>(10000);
  const [calculationMode, setCalculationMode] = useState<CalculationMode>("gross");
  const [period, setPeriod] = useState<Period>("monthly");
  const [currencyDisplay, setCurrencyDisplay] = useState<CurrencyDisplay>("billing");
  const [billingCurrency, setBillingCurrency] = useState<string>("GBP");
  
  // Load list of rules (index)
  useEffect(() => {
    fetch("/rules/index.json")
      .then(r => r.json())
      .then((idx: { code: string; label: string; }[]) => {
        setChoices(idx.map(i => ({ label: i.label, code: i.code, data: null as any })));
        if (idx.length) {
          // Set Germany as default
          const germanyIndex = idx.findIndex(i => i.code === "de");
          setSelected(germanyIndex >= 0 ? idx[germanyIndex].code : idx[0].code);
        }
      });
  }, []);

  // Load selected rule file
  useEffect(() => {
    if (!selected) return;
    fetch(`/rules/${selected}.json`).then(r => r.json()).then((rf: RuleFile) => {
      setRule(rf);
      setRegion("");
    });
  }, [selected]);

  const regions = useMemo(() => {
    if (!rule?.regions) return [];
    return Object.keys(rule.regions);
  }, [rule]);

  // Auto-calculate when inputs change
  const result = useMemo<Outputs | null>(() => {
    if (!rule) return null;
    
    const inputs: Inputs = {
      country: selected,
      salaryAmount,
      salaryPeriod: period,
      outputPeriod: period,
      weeksPerYear: 52,
      monthsPerYear: 12,
      daysPerYear: 260,
      maritalStatus: "single",
      region: region || undefined,
    };
    
    return compute(inputs, rule);
  }, [rule, selected, salaryAmount, period, region]);

  const baseCurrency = rule?.currency || "USD";
  const displayCurrency = currencyDisplay === "billing" ? billingCurrency : baseCurrency;

  // Convert amounts based on currency display mode
  const convertAmount = (amount: number) => {
    return convertCurrency(amount, baseCurrency, displayCurrency);
  };

  // Calculate monthly and annual values
  const getMonthlyAnnualValues = (annualAmount: number) => {
    const monthly = annualAmount / 12;
    return { monthly, annual: annualAmount };
  };

  // Get gross, net, and employer cost
  const grossValues = result ? getMonthlyAnnualValues(result.totals.gross) : { monthly: 0, annual: 0 };
  const netValues = result ? getMonthlyAnnualValues(result.totals.net) : { monthly: 0, annual: 0 };
  const employerTaxValues = result ? getMonthlyAnnualValues(result.totals.employer) : { monthly: 0, annual: 0 };
  const employerTotalValues = result ? getMonthlyAnnualValues(result.totals.employerTotal) : { monthly: 0, annual: 0 };

  // Get minimum wage info
  const getMinimumWageText = () => {
    if (selected === "de") {
      return "Hourly minimum wage must be at least €12.82/hour, currently 62.23/hour";
    }
    if (selected === "uk") {
      return "Hourly minimum wage must be at least £11.44/hour";
    }
    return "";
  };

  return (
    <div className="calculator-container">
      {/* Header */}
      <div className="calculator-header">
        <div className="calculator-logo">
          <img src="/Logo-02.png" alt="Company Logo" />
        </div>
        <div className="calculator-title-section">
          <h1 className="main-title">GLOBAL PAYROLL CALCULATOR</h1>
          <p>Estimate Employee Costs Accurately</p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="calculator-layout">
        {/* Left Panel - Controls */}
        <div className="calculator-controls">
          <div className="control-group">
            <label>What location are you looking into?</label>
            <select value={selected} onChange={e => setSelected(e.target.value)}>
              {choices.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
            </select>
          </div>

          {regions.length > 0 && (
            <div className="control-group">
              <label>Region/State</label>
              <select value={region} onChange={e => setRegion(e.target.value)}>
                <option value="">(Select region)</option>
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          )}

          {/* Calculation Mode Tabs */}
          <div className="tab-buttons">
            <button 
              className={`tab-button ${calculationMode === "gross" ? "active" : ""}`}
              onClick={() => setCalculationMode("gross")}
            >
              Gross Salary
            </button>
            <button 
              className={`tab-button ${calculationMode === "net" ? "active" : ""}`}
              onClick={() => setCalculationMode("net")}
            >
              Net Salary
            </button>
            <button 
              className={`tab-button ${calculationMode === "employer" ? "active" : ""}`}
              onClick={() => setCalculationMode("employer")}
            >
              Cost To Employer
            </button>
          </div>

          {/* Period Toggle */}
          <div className="toggle-group">
            <button 
              className={`toggle-button ${period === "monthly" ? "active" : ""}`}
              onClick={() => setPeriod("monthly")}
            >
              Monthly
            </button>
            <button 
              className={`toggle-button ${period === "annual" ? "active" : ""}`}
              onClick={() => setPeriod("annual")}
            >
              Annual
            </button>
          </div>

          {/* Currency Display Toggle */}
          <div className="currency-toggle-group">
            <button 
              className={`currency-toggle-button ${currencyDisplay === "local" ? "active" : ""}`}
              onClick={() => setCurrencyDisplay("local")}
            >
              Local ({baseCurrency})
            </button>
            <button 
              className={`currency-toggle-button ${currencyDisplay === "billing" ? "active" : ""}`}
              onClick={() => setCurrencyDisplay("billing")}
            >
              Billing ({billingCurrency})
            </button>
          </div>

          {/* Salary Input */}
          <div className="control-group">
            <label>Gross {period === "monthly" ? "Monthly" : "Annual"} Salary</label>
            <input 
              type="number" 
              value={salaryAmount} 
              onChange={e => setSalaryAmount(Number(e.target.value))}
              placeholder={`Enter ${period} salary`}
            />
            {getMinimumWageText() && (
              <div className="minimum-wage-notice">
                {getMinimumWageText()}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Results */}
        <div className="calculator-results">
          <div className="results-header">
            <div className="currency-display-text">
              All values shown in {displayCurrency}
            </div>
            <div className="results-currency-selector">
              <select 
                value={billingCurrency} 
                onChange={e => setBillingCurrency(e.target.value)}
              >
                {currencyOptions.map(c => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.country})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!result ? (
            <div className="empty-state">
              <div className="empty-state-icon">📊</div>
              <p>Adjust the inputs to see cost calculations</p>
            </div>
          ) : (
            <>
              {/* Results Table Header */}
              <div className="results-table-header">
                <div></div>
                <div>Monthly</div>
                <div>Annual</div>
              </div>

              {/* Results Table */}
              <div className="results-table">
                {/* Employee Gross Salary */}
                <ExpandableRow
                  title="Employee Gross Salary"
                  monthlyValue={convertAmount(grossValues.monthly)}
                  annualValue={convertAmount(grossValues.annual)}
                  currency={displayCurrency}
                >
                  <div className="detail-line">
                    <span className="detail-line-name">Base Salary</span>
                    <span className="detail-line-amount">
                      {fmtMoney(convertAmount(grossValues.monthly), displayCurrency)} / month
                    </span>
                  </div>
                </ExpandableRow>

                {/* Employer Estimated Taxes & Contributions */}
                <ExpandableRow
                  title="Employer Estimated Taxes & Contributions"
                  monthlyValue={convertAmount(employerTaxValues.monthly)}
                  annualValue={convertAmount(employerTaxValues.annual)}
                  currency={displayCurrency}
                >
                  {result.employer.map((line, i) => (
                    <div key={i} className="detail-line">
                      <span className="detail-line-name">{line.name}</span>
                      <span className="detail-line-amount">
                        {fmtMoney(convertAmount(line.amount / 12), displayCurrency)}
                      </span>
                    </div>
                  ))}
                </ExpandableRow>

                {/* Total Cost to Employer - Highlighted */}
                <ExpandableRow
                  title="Total Cost to Employer"
                  monthlyValue={convertAmount(employerTotalValues.monthly)}
                  annualValue={convertAmount(employerTotalValues.annual)}
                  currency={displayCurrency}
                  isHighlighted={true}
                >
                  <div className="detail-line">
                    <span className="detail-line-name">Gross Salary</span>
                    <span className="detail-line-amount">
                      {fmtMoney(convertAmount(grossValues.monthly), displayCurrency)}
                    </span>
                  </div>
                  <div className="detail-line">
                    <span className="detail-line-name">Employer Taxes & Contributions</span>
                    <span className="detail-line-amount">
                      {fmtMoney(convertAmount(employerTaxValues.monthly), displayCurrency)}
                    </span>
                  </div>
                </ExpandableRow>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
