const fs = require('fs');
const path = require('path');

console.log('🧪 Testing Tax Rules - Comprehensive Validation\n');
console.log('='.repeat(60));

// List of all updated countries
const updatedCountries = [
  'ca', 'au', 'in', 'br', 'jp', 'sg', 'ch', 'se', 'no', 'dk',
  'fi', 'at', 'be', 'gr', 'cz', 'ro', 'hu', 'hr', 'bg', 'sk', 'si'
];

// Already verified countries
const verifiedCountries = [
  'de', 'uk', 'us', 'fr', 'es', 'nl', 'ie', 'pt', 'it', 'pl', 'ae'
];

const allCountries = [...verifiedCountries, ...updatedCountries];

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const errors = [];

console.log(`\n📊 Testing ${allCountries.length} countries...\n`);

allCountries.forEach((countryCode) => {
  const filePath = path.join(__dirname, 'public', 'rules', `${countryCode}.json`);
  
  console.log(`\n🔍 Testing: ${countryCode.toUpperCase()}`);
  console.log('-'.repeat(40));
  
  // Test 1: File exists
  totalTests++;
  if (!fs.existsSync(filePath)) {
    console.log('❌ File does not exist');
    failedTests++;
    errors.push(`${countryCode}: File not found`);
    return;
  }
  console.log('✅ File exists');
  passedTests++;
  
  // Test 2: Valid JSON
  totalTests++;
  let data;
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    data = JSON.parse(content);
    console.log('✅ Valid JSON format');
    passedTests++;
  } catch (e) {
    console.log(`❌ Invalid JSON: ${e.message}`);
    failedTests++;
    errors.push(`${countryCode}: Invalid JSON - ${e.message}`);
    return;
  }
  
  // Test 3: Has required fields
  totalTests++;
  const requiredFields = ['country', 'currency', 'tax_year', 'sources'];
  const missingFields = requiredFields.filter(field => !data[field]);
  if (missingFields.length > 0) {
    console.log(`❌ Missing fields: ${missingFields.join(', ')}`);
    failedTests++;
    errors.push(`${countryCode}: Missing fields - ${missingFields.join(', ')}`);
  } else {
    console.log('✅ All required fields present');
    passedTests++;
  }
  
  // Test 4: Has sources with valid data
  totalTests++;
  if (!data.sources || !Array.isArray(data.sources) || data.sources.length === 0) {
    console.log('❌ No sources defined');
    failedTests++;
    errors.push(`${countryCode}: No sources`);
  } else if (data.sources.some(s => s.title && s.title.includes('PLACEHOLDER'))) {
    console.log('⚠️  Still has PLACEHOLDER sources');
    failedTests++;
    errors.push(`${countryCode}: Has PLACEHOLDER sources`);
  } else {
    console.log(`✅ Has ${data.sources.length} valid source(s)`);
    passedTests++;
  }
  
  // Test 5: Has ruleSet
  totalTests++;
  if (!data.ruleSet && !data.regions) {
    console.log('❌ No ruleSet or regions defined');
    failedTests++;
    errors.push(`${countryCode}: No ruleSet`);
  } else {
    console.log('✅ Has ruleSet or regions');
    passedTests++;
  }
  
  // Test 6: Has tax bands
  totalTests++;
  let bands = [];
  if (data.ruleSet && data.ruleSet.bands) {
    bands = data.ruleSet.bands;
  } else if (data.regions) {
    const firstRegion = Object.values(data.regions)[0];
    if (firstRegion && firstRegion.ruleSet && firstRegion.ruleSet.bands) {
      bands = firstRegion.ruleSet.bands;
    }
  }
  
  if (bands.length === 0) {
    console.log('❌ No tax bands defined');
    failedTests++;
    errors.push(`${countryCode}: No tax bands`);
  } else {
    console.log(`✅ Has ${bands.length} tax band(s)`);
    passedTests++;
    
    // Test 7: Validate band structure
    totalTests++;
    const invalidBands = bands.filter(band => 
      !band.type || !band.name || !band.base || band.rate === undefined || !band.thresholds
    );
    if (invalidBands.length > 0) {
      console.log(`❌ ${invalidBands.length} invalid band(s)`);
      failedTests++;
      errors.push(`${countryCode}: Invalid band structure`);
    } else {
      console.log('✅ All bands have valid structure');
      passedTests++;
    }
    
    // Test 8: Check for income tax
    totalTests++;
    const hasIncomeTax = bands.some(b => b.type === 'income_tax');
    if (!hasIncomeTax && countryCode !== 'ae' && countryCode !== 'qa') {
      console.log('⚠️  No income tax bands (unusual)');
      failedTests++;
    } else {
      console.log('✅ Has income tax bands (or no-tax country)');
      passedTests++;
    }
    
    // Test 9: Check for employee contributions
    totalTests++;
    const hasEmployeeContrib = bands.some(b => b.type === 'employee_contrib');
    if (hasEmployeeContrib) {
      console.log('✅ Has employee contributions');
      passedTests++;
    } else {
      console.log('⚠️  No employee contributions');
      passedTests++; // Not critical
    }
    
    // Test 10: Check for employer contributions
    totalTests++;
    const hasEmployerContrib = bands.some(b => b.type === 'employer_contrib');
    if (hasEmployerContrib) {
      console.log('✅ Has employer contributions');
      passedTests++;
    } else {
      console.log('⚠️  No employer contributions');
      passedTests++; // Not critical
    }
  }
  
  console.log(`\n📈 Country Summary: ${data.country}`);
  console.log(`   Currency: ${data.currency}`);
  console.log(`   Tax Year: ${data.tax_year}`);
  console.log(`   Bands: ${bands.length}`);
});

// Final Summary
console.log('\n' + '='.repeat(60));
console.log('📊 FINAL TEST RESULTS');
console.log('='.repeat(60));
console.log(`Total Tests: ${totalTests}`);
console.log(`✅ Passed: ${passedTests} (${((passedTests/totalTests)*100).toFixed(1)}%)`);
console.log(`❌ Failed: ${failedTests} (${((failedTests/totalTests)*100).toFixed(1)}%)`);

if (errors.length > 0) {
  console.log('\n❌ ERRORS FOUND:');
  errors.forEach(err => console.log(`   - ${err}`));
} else {
  console.log('\n✅ ALL TESTS PASSED! Ready for production.');
}

console.log('\n' + '='.repeat(60));

// Exit with appropriate code
process.exit(failedTests > 0 ? 1 : 0);
