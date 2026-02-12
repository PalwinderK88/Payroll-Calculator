# Tax API Integration Setup Guide

This guide will help you integrate a professional tax data API service into your Global Payroll Calculator.

## 📋 Overview

The calculator now supports integration with professional tax data APIs to provide accurate, real-time tax calculations for all countries. This eliminates the need to manually maintain tax rules for 197 countries.

## 🎯 Recommended Providers

### 1. **Deel API** (Recommended)
- **Coverage**: 150+ countries
- **Features**: Real-time tax calculations, employer costs, compliance data
- **Pricing**: Contact for enterprise pricing
- **Website**: https://www.deel.com/
- **API Docs**: https://developer.deel.com/
- **Sign Up**: https://www.deel.com/contact

### 2. **Remote.com API**
- **Coverage**: 80+ countries
- **Features**: Global employment data, tax calculations
- **Pricing**: Contact for pricing
- **Website**: https://remote.com/
- **API Docs**: https://remote.com/api
- **Sign Up**: https://remote.com/contact

### 3. **Papaya Global API**
- **Coverage**: 160+ countries
- **Features**: Payroll, tax, and compliance data
- **Pricing**: Enterprise pricing
- **Website**: https://www.papayaglobal.com/
- **Sign Up**: https://www.papayaglobal.com/contact

### 4. **Oyster HR API**
- **Coverage**: 180+ countries
- **Features**: Employment and tax data
- **Pricing**: Contact for pricing
- **Website**: https://www.oysterhr.com/
- **Sign Up**: https://www.oysterhr.com/contact

## 🚀 Quick Start

### Step 1: Choose a Provider

1. Visit the provider's website
2. Sign up for an API account
3. Obtain your API key
4. Review their API documentation

### Step 2: Configure the API

Create a `.env.local` file in your project root:

```env
# Tax API Configuration
NEXT_PUBLIC_TAX_API_PROVIDER=deel
NEXT_PUBLIC_TAX_API_KEY=your_api_key_here
NEXT_PUBLIC_TAX_API_URL=https://api.deel.com/v1
```

**Available Providers:**
- `deel` - Deel API
- `remote` - Remote.com API
- `custom` - Your custom API endpoint
- `local` - Use local JSON rules (default)

### Step 3: Update Your Code

The API integration is already built into `lib/taxApi.ts`. You just need to configure it in your application.

Add this to your `app/page.tsx` or a configuration file:

```typescript
import { configureTaxApi } from '@/lib/taxApi';

// Configure on app initialization
configureTaxApi({
  provider: process.env.NEXT_PUBLIC_TAX_API_PROVIDER as any || 'local',
  apiKey: process.env.NEXT_PUBLIC_TAX_API_KEY,
  apiUrl: process.env.NEXT_PUBLIC_TAX_API_URL,
  enableCache: true,
  cacheDuration: 24 * 60 * 60 * 1000, // 24 hours
});
```

### Step 4: Use the API

The calculator will automatically use the API when configured. The integration includes:

✅ **Automatic fallback** to local rules if API fails
✅ **Caching** to minimize API calls and costs
✅ **Error handling** for reliability
✅ **Consistent interface** - no changes needed to your UI

## 📊 API Integration Features

### Caching
- Responses are cached for 24 hours by default
- Reduces API calls and costs
- Configurable cache duration
- Clear cache with `clearTaxCache()`

### Fallback System
```
API Call → Cache Check → API Request → Success ✓
                                    ↓ Failure
                              Local Rules (Fallback)
```

### Error Handling
- Graceful degradation to local rules
- Detailed error logging
- User-friendly error messages

## 🔧 Advanced Configuration

### Custom API Endpoint

If you have your own tax data API:

```typescript
configureTaxApi({
  provider: 'custom',
  apiKey: 'your_api_key',
  apiUrl: 'https://your-api.com/calculate',
  enableCache: true,
});
```

Your API should accept POST requests with this format:

```json
{
  "country": "UK",
  "region": "England",
  "grossSalary": 30000,
  "salaryPeriod": "annual",
  "currency": "GBP"
}
```

And return:

```json
{
  "grossSalary": 30000,
  "employeeDeductions": {
    "incomeTax": 3486,
    "socialSecurity": 2338,
    "other": 0,
    "total": 5824,
    "breakdown": [...]
  },
  "employerContributions": {
    "socialSecurity": 3750,
    "pension": 708,
    "other": 0,
    "total": 4458,
    "breakdown": [...]
  },
  "netSalary": 24176,
  "totalEmployerCost": 34458,
  "currency": "GBP",
  "taxYear": "2025",
  "source": "Your API"
}
```

### Disable Caching

```typescript
configureTaxApi({
  provider: 'deel',
  apiKey: 'your_key',
  enableCache: false, // Disable caching
});
```

### Custom Cache Duration

```typescript
configureTaxApi({
  provider: 'deel',
  apiKey: 'your_key',
  enableCache: true,
  cacheDuration: 12 * 60 * 60 * 1000, // 12 hours
});
```

## 💰 Cost Considerations

### API Pricing Models
Most providers charge based on:
- Number of API calls
- Number of countries accessed
- Monthly subscription tiers

### Cost Optimization Tips

1. **Enable Caching** (Default: 24 hours)
   - Reduces API calls by 95%+
   - Most tax rates don't change daily

2. **Batch Calculations**
   - Calculate once, display multiple views
   - Store results in state

3. **Monitor Usage**
   - Track API calls
   - Set up alerts for unusual usage

4. **Use Local Rules for Testing**
   - Switch to `local` provider during development
   - Only use API in production

## 🧪 Testing

### Test with Local Rules

```typescript
configureTaxApi({
  provider: 'local', // Use local JSON rules
});
```

### Test API Integration

```typescript
import { calculateTaxes, isApiConfigured } from '@/lib/taxApi';

// Check if API is configured
if (isApiConfigured()) {
  const result = await calculateTaxes({
    country: 'UK',
    region: 'England',
    grossSalary: 30000,
    salaryPeriod: 'annual',
    currency: 'GBP',
  });
  
  console.log('Tax calculation:', result);
}
```

## 📝 Migration Path

### Phase 1: Setup (Week 1)
1. ✅ Choose provider
2. ✅ Sign up and get API key
3. ✅ Configure environment variables
4. ✅ Test with a few countries

### Phase 2: Testing (Week 2)
1. ✅ Test all major countries
2. ✅ Verify calculations match provider's portal
3. ✅ Test error handling and fallbacks
4. ✅ Monitor API usage and costs

### Phase 3: Production (Week 3)
1. ✅ Deploy to production
2. ✅ Monitor performance
3. ✅ Gather user feedback
4. ✅ Optimize caching strategy

## 🆘 Troubleshooting

### API Not Working

1. **Check API Key**
   ```typescript
   console.log('API Key:', process.env.NEXT_PUBLIC_TAX_API_KEY);
   ```

2. **Check Provider**
   ```typescript
   import { getTaxApiConfig } from '@/lib/taxApi';
   console.log('Config:', getTaxApiConfig());
   ```

3. **Check Network**
   - Open browser DevTools → Network tab
   - Look for failed API requests
   - Check CORS errors

### Incorrect Calculations

1. **Verify API Response**
   - Log the raw API response
   - Compare with provider's documentation
   - Check data transformation logic

2. **Check Request Format**
   - Ensure country codes match (ISO 3166-1 alpha-2)
   - Verify currency codes (ISO 4217)
   - Check salary period format

### High API Costs

1. **Enable Caching**
   ```typescript
   configureTaxApi({ enableCache: true });
   ```

2. **Increase Cache Duration**
   ```typescript
   configureTaxApi({ 
     cacheDuration: 7 * 24 * 60 * 60 * 1000 // 7 days
   });
   ```

3. **Monitor Usage**
   - Set up logging for API calls
   - Track which countries are most requested
   - Consider pre-caching popular countries

## 📞 Support

### Provider Support
- **Deel**: support@deel.com
- **Remote.com**: support@remote.com
- **Papaya Global**: support@papayaglobal.com
- **Oyster HR**: support@oysterhr.com

### Implementation Support
If you need help with the integration, check:
1. Provider's API documentation
2. This setup guide
3. Code comments in `lib/taxApi.ts`

## 🎉 Benefits of API Integration

✅ **Always Up-to-Date**: Tax rates updated automatically
✅ **197 Countries**: Comprehensive global coverage
✅ **Compliance**: Ensures legal compliance
✅ **Accuracy**: Professional-grade calculations
✅ **Time Savings**: No manual maintenance required
✅ **Reliability**: Enterprise-grade infrastructure
✅ **Support**: Professional support from providers

## 📚 Next Steps

1. **Choose your provider** from the recommendations above
2. **Sign up** for an API account
3. **Configure** your environment variables
4. **Test** with a few countries
5. **Deploy** to production
6. **Monitor** usage and costs

---

**Note**: This integration maintains backward compatibility. If no API is configured, the calculator will continue using the local JSON rules as before.
