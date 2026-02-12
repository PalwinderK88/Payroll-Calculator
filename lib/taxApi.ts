/**
 * Tax Data API Integration
 * 
 * This module integrates with professional tax data APIs to fetch
 * accurate, up-to-date tax rates and payroll calculations for all countries.
 * 
 * Supported Providers:
 * - Deel API (recommended)
 * - Remote.com API
 * - Custom API endpoint
 */

export type TaxApiProvider = 'deel' | 'remote' | 'custom' | 'local';

export interface TaxApiConfig {
  provider: TaxApiProvider;
  apiKey?: string;
  apiUrl?: string;
  enableCache?: boolean;
  cacheDuration?: number; // in milliseconds
}

export interface TaxCalculationRequest {
  country: string;
  region?: string;
  grossSalary: number;
  salaryPeriod: 'annual' | 'monthly';
  currency: string;
}

export interface TaxCalculationResponse {
  grossSalary: number;
  employeeDeductions: {
    incomeTax: number;
    socialSecurity: number;
    other: number;
    total: number;
    breakdown: Array<{
      name: string;
      amount: number;
      rate: number;
    }>;
  };
  employerContributions: {
    socialSecurity: number;
    pension: number;
    other: number;
    total: number;
    breakdown: Array<{
      name: string;
      amount: number;
      rate: number;
    }>;
  };
  netSalary: number;
  totalEmployerCost: number;
  currency: string;
  taxYear: string;
  source: string;
}

// Cache for API responses
const cache = new Map<string, { data: TaxCalculationResponse; timestamp: number }>();

/**
 * Default configuration
 */
const defaultConfig: TaxApiConfig = {
  provider: 'local', // Start with local rules, switch to API when configured
  enableCache: true,
  cacheDuration: 24 * 60 * 60 * 1000, // 24 hours
};

let currentConfig: TaxApiConfig = { ...defaultConfig };

/**
 * Configure the tax API
 */
export function configureTaxApi(config: Partial<TaxApiConfig>) {
  currentConfig = { ...currentConfig, ...config };
}

/**
 * Get current configuration
 */
export function getTaxApiConfig(): TaxApiConfig {
  return { ...currentConfig };
}

/**
 * Generate cache key
 */
function getCacheKey(request: TaxCalculationRequest): string {
  return `${request.country}-${request.region || 'default'}-${request.grossSalary}-${request.salaryPeriod}`;
}

/**
 * Check if cached data is still valid
 */
function isCacheValid(timestamp: number): boolean {
  if (!currentConfig.enableCache) return false;
  const now = Date.now();
  const duration = currentConfig.cacheDuration || defaultConfig.cacheDuration!;
  return now - timestamp < duration;
}

/**
 * Fetch tax data from Deel API
 */
async function fetchFromDeelApi(request: TaxCalculationRequest): Promise<TaxCalculationResponse> {
  if (!currentConfig.apiKey) {
    throw new Error('Deel API key not configured');
  }

  // Deel API endpoint (example - adjust based on actual API documentation)
  const response = await fetch('https://api.deel.com/v1/payroll/calculate', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${currentConfig.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      country: request.country,
      region: request.region,
      gross_salary: request.grossSalary,
      salary_period: request.salaryPeriod,
      currency: request.currency,
    }),
  });

  if (!response.ok) {
    throw new Error(`Deel API error: ${response.statusText}`);
  }

  const data = await response.json();
  
  // Transform Deel API response to our format
  return transformDeelResponse(data);
}

/**
 * Fetch tax data from Remote.com API
 */
async function fetchFromRemoteApi(request: TaxCalculationRequest): Promise<TaxCalculationResponse> {
  if (!currentConfig.apiKey) {
    throw new Error('Remote.com API key not configured');
  }

  // Remote.com API endpoint (example - adjust based on actual API documentation)
  const response = await fetch('https://api.remote.com/v1/payroll/calculate', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${currentConfig.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      country: request.country,
      region: request.region,
      gross_amount: request.grossSalary,
      period: request.salaryPeriod,
      currency: request.currency,
    }),
  });

  if (!response.ok) {
    throw new Error(`Remote.com API error: ${response.statusText}`);
  }

  const data = await response.json();
  
  // Transform Remote.com API response to our format
  return transformRemoteResponse(data);
}

/**
 * Fetch tax data from custom API
 */
async function fetchFromCustomApi(request: TaxCalculationRequest): Promise<TaxCalculationResponse> {
  if (!currentConfig.apiUrl) {
    throw new Error('Custom API URL not configured');
  }

  const response = await fetch(currentConfig.apiUrl, {
    method: 'POST',
    headers: {
      'Authorization': currentConfig.apiKey ? `Bearer ${currentConfig.apiKey}` : '',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Custom API error: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * Transform Deel API response to our format
 */
function transformDeelResponse(data: any): TaxCalculationResponse {
  // This is a placeholder - adjust based on actual Deel API response format
  return {
    grossSalary: data.gross_salary || 0,
    employeeDeductions: {
      incomeTax: data.employee_tax || 0,
      socialSecurity: data.employee_social_security || 0,
      other: data.employee_other || 0,
      total: data.total_employee_deductions || 0,
      breakdown: data.employee_breakdown || [],
    },
    employerContributions: {
      socialSecurity: data.employer_social_security || 0,
      pension: data.employer_pension || 0,
      other: data.employer_other || 0,
      total: data.total_employer_contributions || 0,
      breakdown: data.employer_breakdown || [],
    },
    netSalary: data.net_salary || 0,
    totalEmployerCost: data.total_cost || 0,
    currency: data.currency || 'USD',
    taxYear: data.tax_year || new Date().getFullYear().toString(),
    source: 'Deel API',
  };
}

/**
 * Transform Remote.com API response to our format
 */
function transformRemoteResponse(data: any): TaxCalculationResponse {
  // This is a placeholder - adjust based on actual Remote.com API response format
  return {
    grossSalary: data.gross || 0,
    employeeDeductions: {
      incomeTax: data.taxes?.employee || 0,
      socialSecurity: data.social_security?.employee || 0,
      other: 0,
      total: data.total_deductions || 0,
      breakdown: data.deductions_breakdown || [],
    },
    employerContributions: {
      socialSecurity: data.social_security?.employer || 0,
      pension: data.pension?.employer || 0,
      other: 0,
      total: data.total_contributions || 0,
      breakdown: data.contributions_breakdown || [],
    },
    netSalary: data.net || 0,
    totalEmployerCost: data.employer_cost || 0,
    currency: data.currency || 'USD',
    taxYear: data.year || new Date().getFullYear().toString(),
    source: 'Remote.com API',
  };
}

/**
 * Main function to calculate taxes using configured API
 */
export async function calculateTaxes(
  request: TaxCalculationRequest
): Promise<TaxCalculationResponse> {
  // Check cache first
  if (currentConfig.enableCache) {
    const cacheKey = getCacheKey(request);
    const cached = cache.get(cacheKey);
    
    if (cached && isCacheValid(cached.timestamp)) {
      console.log('Returning cached tax data');
      return cached.data;
    }
  }

  let response: TaxCalculationResponse;

  try {
    // Fetch from configured provider
    switch (currentConfig.provider) {
      case 'deel':
        response = await fetchFromDeelApi(request);
        break;
      case 'remote':
        response = await fetchFromRemoteApi(request);
        break;
      case 'custom':
        response = await fetchFromCustomApi(request);
        break;
      case 'local':
      default:
        throw new Error('Local rules - API not configured');
    }

    // Cache the response
    if (currentConfig.enableCache) {
      const cacheKey = getCacheKey(request);
      cache.set(cacheKey, {
        data: response,
        timestamp: Date.now(),
      });
    }

    return response;
  } catch (error) {
    console.error('Tax API error:', error);
    throw error;
  }
}

/**
 * Clear the cache
 */
export function clearTaxCache() {
  cache.clear();
}

/**
 * Check if API is configured and available
 */
export function isApiConfigured(): boolean {
  return currentConfig.provider !== 'local' && !!currentConfig.apiKey;
}
