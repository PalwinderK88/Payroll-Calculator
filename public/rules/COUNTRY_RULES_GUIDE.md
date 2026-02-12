# Country Tax Rules Guide

## Overview

This directory contains tax calculation rules for 197+ countries. Each country has a JSON file (e.g., `us.json`, `uk.json`) that defines:
- Income tax brackets
- Employee social security contributions
- Employer social security contributions
- Personal allowances
- Tax year information

## File Structure

Each country rule file follows this structure:

```json
{
  "country": "Country Name",
  "currency": "CUR",
  "tax_year": "2024",
  "sources": [
    { 
      "title": "Official tax authority reference",
      "url": "https://..." 
    }
  ],
  "ruleSet": {
    "parameters": {
      "personal_allowance": 0
    },
    "bands": [
      {
        "type": "income_tax",
        "name": "Tax Band Name",
        "base": "taxable",
        "rate": 0.20,
        "thresholds": [0, 50000]
      }
    ]
  }
}
```

## Band Types

- **income_tax**: Income tax deducted from employee
- **employee_contrib**: Employee social security/pension contributions
- **employer_contrib**: Employer social security/pension contributions
- **surtax**: Additional taxes (e.g., solidarity tax)

## Base Types

- **gross**: Calculate on gross salary
- **taxable**: Calculate on taxable income (gross - personal allowance)
- **cap_kv**: Capped at health insurance limit (Germany-specific)
- **cap_rv**: Capped at pension insurance limit (Germany-specific)
- **cap_custom**: Custom cap defined in band

## Thresholds

Thresholds define the income range for each tax band:
- `[0, 50000]`: Applies to income from 0 to 50,000
- `[50000, 100000]`: Applies to income from 50,000 to 100,000
- `[100000, 999999999]`: Applies to income above 100,000

## How to Update a Country's Tax Rules

### Step 1: Find Official Tax Data

Research the country's official tax authority website to find:
1. Current tax year rates
2. Income tax brackets and rates
3. Social security contribution rates (employee and employer)
4. Personal allowances or tax-free thresholds
5. Any caps on contributions

### Step 2: Update the JSON File

1. Open the country's JSON file (e.g., `public/rules/ca.json` for Canada)
2. Update the `tax_year` field
3. Update the `currency` if needed
4. Add official source URLs in the `sources` array
5. Update `personal_allowance` if applicable
6. Update or add tax bands

### Step 3: Example - Updating Canada

```json
{
  "country": "Canada",
  "currency": "CAD",
  "tax_year": "2024",
  "sources": [
    { 
      "title": "Canada Revenue Agency - Federal Tax Rates",
      "url": "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html"
    }
  ],
  "ruleSet": {
    "parameters": {
      "personal_allowance": 15000
    },
    "bands": [
      {
        "type": "income_tax",
        "name": "Federal Tax 15%",
        "base": "taxable",
        "rate": 0.15,
        "thresholds": [0, 53359]
      },
      {
        "type": "income_tax",
        "name": "Federal Tax 20.5%",
        "base": "taxable",
        "rate": 0.205,
        "thresholds": [53359, 106717]
      },
      {
        "type": "income_tax",
        "name": "Federal Tax 26%",
        "base": "taxable",
        "rate": 0.26,
        "thresholds": [106717, 165430]
      },
      {
        "type": "income_tax",
        "name": "Federal Tax 29%",
        "base": "taxable",
        "rate": 0.29,
        "thresholds": [165430, 235675]
      },
      {
        "type": "income_tax",
        "name": "Federal Tax 33%",
        "base": "taxable",
        "rate": 0.33,
        "thresholds": [235675, 999999999]
      },
      {
        "type": "employee_contrib",
        "name": "CPP Employee 5.95%",
        "base": "gross",
        "rate": 0.0595,
        "thresholds": [3500, 66600]
      },
      {
        "type": "employee_contrib",
        "name": "EI Employee 1.63%",
        "base": "gross",
        "rate": 0.0163,
        "thresholds": [0, 63200]
      },
      {
        "type": "employer_contrib",
        "name": "CPP Employer 5.95%",
        "base": "gross",
        "rate": 0.0595,
        "thresholds": [3500, 66600]
      },
      {
        "type": "employer_contrib",
        "name": "EI Employer 2.28%",
        "base": "gross",
        "rate": 0.0228,
        "thresholds": [0, 63200]
      }
    ]
  }
}
```

## Currently Accurate Countries

The following countries have been verified with accurate tax data:
- 🇩🇪 Germany (DE)
- 🇬🇧 United Kingdom (UK)
- 🇺🇸 United States (US)
- 🇫🇷 France (FR)
- 🇪🇸 Spain (ES)
- 🇳🇱 Netherlands (NL)
- 🇮🇪 Ireland (IE)
- 🇵🇹 Portugal (PT)
- 🇮🇹 Italy (IT)
- 🇵🇱 Poland (PL)
- 🇦🇪 United Arab Emirates (UAE)

## Placeholder Countries

All other countries currently use placeholder tax rules with:
- 10% tax on income 0-30,000
- 20% tax on income 30,000-80,000
- 30% tax on income above 80,000
- 7% employee social security
- 10% employer social security

**These MUST be updated with accurate data before use in production.**

## Important Notes

1. **Tax laws change annually** - Always verify you're using current year data
2. **Regional variations** - Some countries (like US, Canada) have state/provincial taxes that need separate handling
3. **Currency** - Ensure the currency code matches the country's official currency
4. **Thresholds** - Use annual amounts even if calculating monthly salaries (the engine handles conversion)
5. **Testing** - Always test calculations with known examples from official tax calculators

## Resources

- [OECD Tax Database](https://www.oecd.org/tax/tax-policy/tax-database/)
- [PwC Worldwide Tax Summaries](https://taxsummaries.pwc.com/)
- [Deloitte International Tax Source](https://dits.deloitte.com/)
- Individual country tax authority websites

## Contributing

When updating a country's tax rules:
1. Document your sources in the `sources` array
2. Include the tax year
3. Test with official examples
4. Update this README to mark the country as verified
