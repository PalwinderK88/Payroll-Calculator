const fs = require('fs');
const path = require('path');

// Read the index file
const indexPath = path.join(__dirname, '../public/rules/index.json');
const countries = JSON.parse(fs.readFileSync(indexPath, 'utf8'));

// Read the template
const templatePath = path.join(__dirname, '../public/rules/_template.json');
const template = JSON.parse(fs.readFileSync(templatePath, 'utf8'));

// Currency mapping for countries (approximate)
const currencyMap = {
  'af': { currency: 'AFN', name: 'Afghanistan' },
  'al': { currency: 'ALL', name: 'Albania' },
  'dz': { currency: 'DZD', name: 'Algeria' },
  'ad': { currency: 'EUR', name: 'Andorra' },
  'ao': { currency: 'AOA', name: 'Angola' },
  'ag': { currency: 'XCD', name: 'Antigua and Barbuda' },
  'ar': { currency: 'ARS', name: 'Argentina' },
  'am': { currency: 'AMD', name: 'Armenia' },
  'au': { currency: 'AUD', name: 'Australia' },
  'at': { currency: 'EUR', name: 'Austria' },
  'az': { currency: 'AZN', name: 'Azerbaijan' },
  'bs': { currency: 'BSD', name: 'Bahamas' },
  'bh': { currency: 'BHD', name: 'Bahrain' },
  'bd': { currency: 'BDT', name: 'Bangladesh' },
  'bb': { currency: 'BBD', name: 'Barbados' },
  'by': { currency: 'BYN', name: 'Belarus' },
  'be': { currency: 'EUR', name: 'Belgium' },
  'bz': { currency: 'BZD', name: 'Belize' },
  'bj': { currency: 'XOF', name: 'Benin' },
  'bt': { currency: 'BTN', name: 'Bhutan' },
  'bo': { currency: 'BOB', name: 'Bolivia' },
  'ba': { currency: 'BAM', name: 'Bosnia and Herzegovina' },
  'bw': { currency: 'BWP', name: 'Botswana' },
  'br': { currency: 'BRL', name: 'Brazil' },
  'bn': { currency: 'BND', name: 'Brunei' },
  'bg': { currency: 'BGN', name: 'Bulgaria' },
  'bf': { currency: 'XOF', name: 'Burkina Faso' },
  'bi': { currency: 'BIF', name: 'Burundi' },
  'cv': { currency: 'CVE', name: 'Cabo Verde' },
  'kh': { currency: 'KHR', name: 'Cambodia' },
  'cm': { currency: 'XAF', name: 'Cameroon' },
  'ca': { currency: 'CAD', name: 'Canada' },
  'cf': { currency: 'XAF', name: 'Central African Republic' },
  'td': { currency: 'XAF', name: 'Chad' },
  'cl': { currency: 'CLP', name: 'Chile' },
  'cn': { currency: 'CNY', name: 'China' },
  'co': { currency: 'COP', name: 'Colombia' },
  'km': { currency: 'KMF', name: 'Comoros' },
  'cg': { currency: 'XAF', name: 'Congo' },
  'cd': { currency: 'CDF', name: 'Congo (Democratic Republic)' },
  'cr': { currency: 'CRC', name: 'Costa Rica' },
  'ci': { currency: 'XOF', name: 'Côte d\'Ivoire' },
  'hr': { currency: 'EUR', name: 'Croatia' },
  'cu': { currency: 'CUP', name: 'Cuba' },
  'cy': { currency: 'EUR', name: 'Cyprus' },
  'cz': { currency: 'CZK', name: 'Czech Republic' },
  'dk': { currency: 'DKK', name: 'Denmark' },
  'dj': { currency: 'DJF', name: 'Djibouti' },
  'dm': { currency: 'XCD', name: 'Dominica' },
  'do': { currency: 'DOP', name: 'Dominican Republic' },
  'ec': { currency: 'USD', name: 'Ecuador' },
  'eg': { currency: 'EGP', name: 'Egypt' },
  'sv': { currency: 'USD', name: 'El Salvador' },
  'gq': { currency: 'XAF', name: 'Equatorial Guinea' },
  'er': { currency: 'ERN', name: 'Eritrea' },
  'ee': { currency: 'EUR', name: 'Estonia' },
  'sz': { currency: 'SZL', name: 'Eswatini' },
  'et': { currency: 'ETB', name: 'Ethiopia' },
  'fj': { currency: 'FJD', name: 'Fiji' },
  'fi': { currency: 'EUR', name: 'Finland' },
  'ga': { currency: 'XAF', name: 'Gabon' },
  'gm': { currency: 'GMD', name: 'Gambia' },
  'ge': { currency: 'GEL', name: 'Georgia' },
  'gh': { currency: 'GHS', name: 'Ghana' },
  'gr': { currency: 'EUR', name: 'Greece' },
  'gd': { currency: 'XCD', name: 'Grenada' },
  'gt': { currency: 'GTQ', name: 'Guatemala' },
  'gn': { currency: 'GNF', name: 'Guinea' },
  'gw': { currency: 'XOF', name: 'Guinea-Bissau' },
  'gy': { currency: 'GYD', name: 'Guyana' },
  'ht': { currency: 'HTG', name: 'Haiti' },
  'hn': { currency: 'HNL', name: 'Honduras' },
  'hk': { currency: 'HKD', name: 'Hong Kong' },
  'hu': { currency: 'HUF', name: 'Hungary' },
  'is': { currency: 'ISK', name: 'Iceland' },
  'in': { currency: 'INR', name: 'India' },
  'id': { currency: 'IDR', name: 'Indonesia' },
  'ir': { currency: 'IRR', name: 'Iran' },
  'iq': { currency: 'IQD', name: 'Iraq' },
  'il': { currency: 'ILS', name: 'Israel' },
  'jm': { currency: 'JMD', name: 'Jamaica' },
  'jp': { currency: 'JPY', name: 'Japan' },
  'jo': { currency: 'JOD', name: 'Jordan' },
  'kz': { currency: 'KZT', name: 'Kazakhstan' },
  'ke': { currency: 'KES', name: 'Kenya' },
  'ki': { currency: 'AUD', name: 'Kiribati' },
  'kp': { currency: 'KPW', name: 'North Korea' },
  'kr': { currency: 'KRW', name: 'South Korea' },
  'kw': { currency: 'KWD', name: 'Kuwait' },
  'kg': { currency: 'KGS', name: 'Kyrgyzstan' },
  'la': { currency: 'LAK', name: 'Laos' },
  'lv': { currency: 'EUR', name: 'Latvia' },
  'lb': { currency: 'LBP', name: 'Lebanon' },
  'ls': { currency: 'LSL', name: 'Lesotho' },
  'lr': { currency: 'LRD', name: 'Liberia' },
  'ly': { currency: 'LYD', name: 'Libya' },
  'li': { currency: 'CHF', name: 'Liechtenstein' },
  'lt': { currency: 'EUR', name: 'Lithuania' },
  'lu': { currency: 'EUR', name: 'Luxembourg' },
  'mg': { currency: 'MGA', name: 'Madagascar' },
  'mw': { currency: 'MWK', name: 'Malawi' },
  'my': { currency: 'MYR', name: 'Malaysia' },
  'mv': { currency: 'MVR', name: 'Maldives' },
  'ml': { currency: 'XOF', name: 'Mali' },
  'mt': { currency: 'EUR', name: 'Malta' },
  'mh': { currency: 'USD', name: 'Marshall Islands' },
  'mr': { currency: 'MRU', name: 'Mauritania' },
  'mu': { currency: 'MUR', name: 'Mauritius' },
  'mx': { currency: 'MXN', name: 'Mexico' },
  'fm': { currency: 'USD', name: 'Micronesia' },
  'md': { currency: 'MDL', name: 'Moldova' },
  'mc': { currency: 'EUR', name: 'Monaco' },
  'mn': { currency: 'MNT', name: 'Mongolia' },
  'me': { currency: 'EUR', name: 'Montenegro' },
  'ma': { currency: 'MAD', name: 'Morocco' },
  'mz': { currency: 'MZN', name: 'Mozambique' },
  'mm': { currency: 'MMK', name: 'Myanmar' },
  'na': { currency: 'NAD', name: 'Namibia' },
  'nr': { currency: 'AUD', name: 'Nauru' },
  'np': { currency: 'NPR', name: 'Nepal' },
  'nz': { currency: 'NZD', name: 'New Zealand' },
  'ni': { currency: 'NIO', name: 'Nicaragua' },
  'ne': { currency: 'XOF', name: 'Niger' },
  'ng': { currency: 'NGN', name: 'Nigeria' },
  'mk': { currency: 'MKD', name: 'North Macedonia' },
  'no': { currency: 'NOK', name: 'Norway' },
  'om': { currency: 'OMR', name: 'Oman' },
  'pk': { currency: 'PKR', name: 'Pakistan' },
  'pw': { currency: 'USD', name: 'Palau' },
  'ps': { currency: 'ILS', name: 'Palestine' },
  'pa': { currency: 'PAB', name: 'Panama' },
  'pg': { currency: 'PGK', name: 'Papua New Guinea' },
  'py': { currency: 'PYG', name: 'Paraguay' },
  'pe': { currency: 'PEN', name: 'Peru' },
  'ph': { currency: 'PHP', name: 'Philippines' },
  'qa': { currency: 'QAR', name: 'Qatar' },
  'ro': { currency: 'RON', name: 'Romania' },
  'ru': { currency: 'RUB', name: 'Russia' },
  'rw': { currency: 'RWF', name: 'Rwanda' },
  'kn': { currency: 'XCD', name: 'Saint Kitts and Nevis' },
  'lc': { currency: 'XCD', name: 'Saint Lucia' },
  'vc': { currency: 'XCD', name: 'Saint Vincent and the Grenadines' },
  'ws': { currency: 'WST', name: 'Samoa' },
  'sm': { currency: 'EUR', name: 'San Marino' },
  'st': { currency: 'STN', name: 'Sao Tome and Principe' },
  'sa': { currency: 'SAR', name: 'Saudi Arabia' },
  'sn': { currency: 'XOF', name: 'Senegal' },
  'rs': { currency: 'RSD', name: 'Serbia' },
  'sc': { currency: 'SCR', name: 'Seychelles' },
  'sl': { currency: 'SLL', name: 'Sierra Leone' },
  'sg': { currency: 'SGD', name: 'Singapore' },
  'sk': { currency: 'EUR', name: 'Slovakia' },
  'si': { currency: 'EUR', name: 'Slovenia' },
  'sb': { currency: 'SBD', name: 'Solomon Islands' },
  'so': { currency: 'SOS', name: 'Somalia' },
  'za': { currency: 'ZAR', name: 'South Africa' },
  'ss': { currency: 'SSP', name: 'South Sudan' },
  'lk': { currency: 'LKR', name: 'Sri Lanka' },
  'sd': { currency: 'SDG', name: 'Sudan' },
  'sr': { currency: 'SRD', name: 'Suriname' },
  'se': { currency: 'SEK', name: 'Sweden' },
  'ch': { currency: 'CHF', name: 'Switzerland' },
  'sy': { currency: 'SYP', name: 'Syria' },
  'tw': { currency: 'TWD', name: 'Taiwan' },
  'tj': { currency: 'TJS', name: 'Tajikistan' },
  'tz': { currency: 'TZS', name: 'Tanzania' },
  'th': { currency: 'THB', name: 'Thailand' },
  'tl': { currency: 'USD', name: 'Timor-Leste' },
  'tg': { currency: 'XOF', name: 'Togo' },
  'to': { currency: 'TOP', name: 'Tonga' },
  'tt': { currency: 'TTD', name: 'Trinidad and Tobago' },
  'tn': { currency: 'TND', name: 'Tunisia' },
  'tr': { currency: 'TRY', name: 'Turkey' },
  'tm': { currency: 'TMT', name: 'Turkmenistan' },
  'tv': { currency: 'AUD', name: 'Tuvalu' },
  'ug': { currency: 'UGX', name: 'Uganda' },
  'ua': { currency: 'UAH', name: 'Ukraine' },
  'ae': { currency: 'AED', name: 'United Arab Emirates' },
  'uy': { currency: 'UYU', name: 'Uruguay' },
  'uz': { currency: 'UZS', name: 'Uzbekistan' },
  'vu': { currency: 'VUV', name: 'Vanuatu' },
  'va': { currency: 'EUR', name: 'Vatican City' },
  've': { currency: 'VES', name: 'Venezuela' },
  'vn': { currency: 'VND', name: 'Vietnam' },
  'ye': { currency: 'YER', name: 'Yemen' },
  'zm': { currency: 'ZMW', name: 'Zambia' },
  'zw': { currency: 'ZWL', name: 'Zimbabwe' }
};

// Check which countries already have rule files
const rulesDir = path.join(__dirname, '../public/rules');
const existingFiles = fs.readdirSync(rulesDir)
  .filter(f => f.endsWith('.json') && f !== 'index.json' && f !== '_template.json')
  .map(f => f.replace('.json', ''));

console.log(`Found ${existingFiles.length} existing rule files`);
console.log(`Total countries in index: ${countries.length}`);

// Generate rule files for missing countries
let created = 0;
countries.forEach(country => {
  if (!existingFiles.includes(country.code)) {
    const countryData = currencyMap[country.code] || { currency: 'USD', name: country.label };
    const ruleFile = {
      ...template,
      country: countryData.name,
      currency: countryData.currency,
      sources: [
        { 
          title: `PLACEHOLDER - Update with actual ${countryData.name} tax authority data`,
          url: ""
        }
      ]
    };
    
    const filePath = path.join(rulesDir, `${country.code}.json`);
    fs.writeFileSync(filePath, JSON.stringify(ruleFile, null, 2));
    created++;
    console.log(`Created: ${country.code}.json (${countryData.name})`);
  }
});

console.log(`\nCreated ${created} new rule files`);
console.log(`Total rule files now: ${existingFiles.length + created}`);
