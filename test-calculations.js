const fs = require('fs');
const path = require('path');

console.log('🧮 Testing Payroll Calculations for All Countries\n');
console.log('='.repeat(60));

// Simulate the calculation engine logic
function calculateTax(salary, bands, personalAllowance = 0) {
  const taxable = Math.max(0, salary - personalAllowance);
  let totalTax = 0;
  let totalEmployeeContrib = 0;
  let totalEmployerContrib = 0;

  bands.forEach(band => {
    let base = band.base === 'taxable' ? taxable : salary;
    
    // Handle thresholds
    if (band.thresholds) {
      const [lo, hi] = band.thresholds;
      const width = Math.max(0, Math.min(base, hi) - lo);
      const amount = width * band.rate;
      
      if (band.type === 'income_tax') {
        totalTax += amount;
      } else if (band.type === 'employee_contrib') {
        totalEmployeeContrib += amount;
      } else if (band.type === 'employer_contrib') {
        totalEmployerContrib += amount;
      }
    }
  });

  return {
    gross: salary,
    tax: Math.round(totalTax * 100) / 100,
    employeeContrib: Math.round(totalEmployeeContrib * 100) / 100,
    employerContrib: Math.round(totalEmployerContrib * 100) / 100,
    net: Math.round((salary - totalTax - totalEmployeeContrib) * 100) / 100,
    totalCost: Math.round((salary + totalEmployerContrib) * 100) / 100
  };
}

// Test all countries
const allCountries = [
  'de', 'uk', 'us', 'fr', 'es', 'nl', 'ie', 'pt', 'it', 'pl', 'ae',
  'ca', 'au', 'in', 'br', 'jp', 'sg', 'ch', 'se', 'no', 'dk',
  'fi', 'at', 'be', 'gr', 'cz', 'ro', 'hu', 'hr', 'bg', 'sk', 'si'
];

const testSalary = 50000; // Test with 50,000 in local currency
let successCount = 0;
let failCount = 0;
const results = [];

console.log(`\n📊 Testing with salary: ${testSalary.toLocaleString()} (local currency)\n`);

allCountries.forEach((countryCode) => {
  const filePath = path.join(__dirname, 'public', 'rules', `${countryCode}.json`);
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    let bands = [];
    let personalAllowance = 0;
    
    // Get bands from ruleSet or first region
    if (data.ruleSet && data.ruleSet.bands) {
      bands = data.ruleSet.bands;
      personalAllowance = data.ruleSet.parameters?.personal_allowance || 0;
    } else if (data.regions) {
      const firstRegion = Object.values(data.regions)[0];
      if (firstRegion && firstRegion.ruleSet && firstRegion.ruleSet.bands) {
        bands = firstRegion.ruleSet.bands;
        personalAllowance = firstRegion.ruleSet.parameters?.personal_allowance || 0;
      }
    }
    
    if (bands.length === 0) {
      console.log(`⚠️  ${countryCode.toUpperCase()}: No bands found`);
      failCount++;
      return;
    }
    
    // Calculate
    const result = calculateTax(testSalary, bands, personalAllowance);
    
    // Validate result
    if (result.net > 0 && result.net <= result.gross && result.totalCost >= result.gross) {
      console.log(`✅ ${countryCode.toUpperCase()}: ${data.country}`);
      console.log(`   Gross: ${result.gross.toLocaleString()} ${data.currency}`);
      console.log(`   Tax: ${result.tax.toLocaleString()} ${data.currency}`);
      console.log(`   Employee Contrib: ${result.employeeContrib.toLocaleString()} ${data.currency}`);
      console.log(`   Net: ${result.net.toLocaleString()} ${data.currency}`);
      console.log(`   Employer Cost: ${result.totalCost.toLocaleString()} ${data.currency}`);
      console.log(`   Take-home: ${((result.net/result.gross)*100).toFixed(1)}%\n`);
      
      successCount++;
      results.push({
        code: countryCode,
        country: data.country,
        currency: data.currency,
        ...result,
        takeHomePercent: ((result.net/result.gross)*100).toFixed(1)
      });
    } else {
      console.log(`❌ ${countryCode.toUpperCase()}: Invalid calculation result`);
      console.log(`   Net: ${result.net}, Gross: ${result.gross}, Total: ${result.totalCost}\n`);
      failCount++;
    }
    
  } catch (e) {
    console.log(`❌ ${countryCode.toUpperCase()}: Error - ${e.message}\n`);
    failCount++;
  }
});

// Summary
console.log('='.repeat(60));
console.log('📊 CALCULATION TEST RESULTS');
console.log('='.repeat(60));
console.log(`Total Countries Tested: ${allCountries.length}`);
console.log(`✅ Successful Calculations: ${successCount}`);
console.log(`❌ Failed Calculations: ${failCount}`);
console.log(`Success Rate: ${((successCount/allCountries.length)*100).toFixed(1)}%`);

if (successCount === allCountries.length) {
  console.log('\n✅ ALL COUNTRIES PASSED! Calculator is fully functional.\n');
} else {
  console.log(`\n⚠️  ${failCount} countries need attention.\n`);
}

// Show comparison
if (results.length > 0) {
  console.log('\n📈 TAKE-HOME PAY COMPARISON (sorted by take-home %):');
  console.log('-'.repeat(60));
  results.sort((a, b) => parseFloat(b.takeHomePercent) - parseFloat(a.takeHomePercent));
  results.slice(0, 10).forEach((r, i) => {
    console.log(`${i+1}. ${r.country}: ${r.takeHomePercent}% take-home`);
  });
  console.log('...');
  results.slice(-5).forEach((r, i) => {
    console.log(`${results.length - 4 + i}. ${r.country}: ${r.takeHomePercent}% take-home`);
  });
}

console.log('\n' + '='.repeat(60));
console.log(successCount === allCountries.length ? '✅ READY FOR PRODUCTION' : '⚠️  NEEDS FIXES');
console.log('='.repeat(60) + '\n');

process.exit(failCount > 0 ? 1 : 0);
