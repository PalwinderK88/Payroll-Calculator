# 🚀 Deployment Guide - Global Payroll Calculator

This guide will help you deploy your Global Payroll Calculator to production and connect it to your custom domain.

## 📋 Deployment Options

### ⭐ **Option 1: Vercel (Recommended - Easiest)**
- **Best for**: Next.js applications (your app is built with Next.js)
- **Cost**: Free tier available, then $20/month for Pro
- **Setup Time**: 5 minutes
- **Custom Domain**: Free SSL certificate included
- **Performance**: Excellent (global CDN)

### Option 2: Netlify
- **Cost**: Free tier available, then $19/month for Pro
- **Setup Time**: 10 minutes
- **Custom Domain**: Free SSL certificate included

### Option 3: AWS (Advanced)
- **Cost**: Pay-as-you-go (typically $10-50/month)
- **Setup Time**: 30-60 minutes
- **Requires**: More technical knowledge

### Option 4: DigitalOcean/Linode
- **Cost**: $5-20/month
- **Setup Time**: 30 minutes
- **Requires**: Server management knowledge

---

## 🎯 Recommended: Deploy to Vercel

Vercel is the company behind Next.js, so it's the perfect hosting platform for your calculator.

### Step 1: Prepare Your Project

1. **Create a GitHub Repository** (if you haven't already)

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Global Payroll Calculator"

# Create repository on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/payroll-calculator.git
git branch -M main
git push -u origin main
```

2. **Create `.gitignore` file** (if not exists)

```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local
.env

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
```

### Step 2: Deploy to Vercel

#### Option A: Using Vercel Website (Easiest)

1. **Go to Vercel**: https://vercel.com/
2. **Sign up** with your GitHub account
3. **Click "Add New Project"**
4. **Import your GitHub repository**
5. **Configure Project**:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (leave as default)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `.next` (auto-filled)
6. **Add Environment Variables** (if using Deel API):
   ```
   NEXT_PUBLIC_TAX_API_PROVIDER=deel
   NEXT_PUBLIC_TAX_API_KEY=your_api_key_here
   NEXT_PUBLIC_TAX_API_URL=https://api.deel.com/v1
   ```
7. **Click "Deploy"**
8. **Wait 2-3 minutes** - Your site will be live!

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? payroll-calculator
# - Directory? ./
# - Override settings? No

# Your site is now live at: https://payroll-calculator-xxx.vercel.app
```

### Step 3: Connect Your Custom Domain

1. **In Vercel Dashboard**:
   - Go to your project
   - Click **"Settings"** → **"Domains"**
   - Click **"Add Domain"**
   - Enter your domain: `calculator.yourdomain.com` or `yourdomain.com`

2. **Update DNS Records** (in your domain registrar):

   **For subdomain** (e.g., calculator.yourdomain.com):
   ```
   Type: CNAME
   Name: calculator
   Value: cname.vercel-dns.com
   TTL: 3600
   ```

   **For root domain** (e.g., yourdomain.com):
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   TTL: 3600
   ```

3. **Wait for DNS propagation** (5 minutes - 48 hours, usually ~1 hour)

4. **SSL Certificate**: Vercel automatically provisions a free SSL certificate

### Step 4: Verify Deployment

1. Visit your domain: `https://calculator.yourdomain.com`
2. Test the calculator with different countries
3. Verify all features work correctly

---

## 🔧 Alternative: Deploy to Netlify

### Step 1: Prepare Build Configuration

Create `netlify.toml` in your project root:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Step 2: Deploy

1. **Go to Netlify**: https://www.netlify.com/
2. **Sign up** with GitHub
3. **Click "Add new site"** → **"Import an existing project"**
4. **Connect to GitHub** and select your repository
5. **Configure**:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. **Add Environment Variables** (if using Deel API)
7. **Click "Deploy"**

### Step 3: Connect Custom Domain

1. In Netlify Dashboard → **Domain Settings**
2. **Add custom domain**
3. **Update DNS** at your registrar:
   ```
   Type: CNAME
   Name: calculator (or @)
   Value: your-site.netlify.app
   ```

---

## 🌐 DNS Configuration Examples

### Common Domain Registrars:

#### GoDaddy
1. Go to **DNS Management**
2. Add **CNAME Record**:
   - Type: CNAME
   - Host: calculator
   - Points to: cname.vercel-dns.com
   - TTL: 1 Hour

#### Namecheap
1. Go to **Advanced DNS**
2. Add **New Record**:
   - Type: CNAME Record
   - Host: calculator
   - Value: cname.vercel-dns.com
   - TTL: Automatic

#### Cloudflare
1. Go to **DNS** tab
2. **Add record**:
   - Type: CNAME
   - Name: calculator
   - Target: cname.vercel-dns.com
   - Proxy status: Proxied (orange cloud)

#### Google Domains
1. Go to **DNS**
2. **Custom resource records**:
   - Name: calculator
   - Type: CNAME
   - TTL: 1H
   - Data: cname.vercel-dns.com

---

## 📊 Post-Deployment Checklist

### ✅ Functionality Testing
- [ ] Calculator loads correctly
- [ ] Country dropdown works (all 197 countries)
- [ ] Salary input accepts numbers
- [ ] Calculations display correctly
- [ ] Monthly/Annual toggle works
- [ ] Currency selector works
- [ ] Expandable rows work
- [ ] All 3 sections display properly
- [ ] Mobile responsive design works

### ✅ Performance Testing
- [ ] Page loads in < 3 seconds
- [ ] No console errors
- [ ] Images load properly
- [ ] Fonts load correctly

### ✅ SEO & Analytics (Optional)
- [ ] Add Google Analytics
- [ ] Add meta tags for SEO
- [ ] Add Open Graph tags for social sharing
- [ ] Submit sitemap to Google Search Console

---

## 🔐 Environment Variables

### For Production (Vercel/Netlify):

```env
# Tax API Configuration (when you have Deel API)
NEXT_PUBLIC_TAX_API_PROVIDER=deel
NEXT_PUBLIC_TAX_API_KEY=your_production_api_key
NEXT_PUBLIC_TAX_API_URL=https://api.deel.com/v1

# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### How to Add in Vercel:
1. Project Settings → Environment Variables
2. Add each variable
3. Select "Production" environment
4. Click "Save"
5. Redeploy for changes to take effect

---

## 🚀 Continuous Deployment

Once set up, every time you push to GitHub:
1. Vercel/Netlify automatically detects the change
2. Builds your project
3. Deploys to production
4. Your site updates automatically (usually within 2-3 minutes)

### To Update Your Site:

```bash
# Make changes to your code
git add .
git commit -m "Update: description of changes"
git push origin main

# Vercel/Netlify automatically deploys the changes
```

---

## 💰 Cost Breakdown

### Vercel (Recommended)
- **Free Tier**: 
  - 100 GB bandwidth/month
  - Unlimited projects
  - Custom domains
  - SSL certificates
  - Perfect for starting out

- **Pro Tier** ($20/month):
  - 1 TB bandwidth/month
  - Advanced analytics
  - Password protection
  - Better for production/business use

### Netlify
- **Free Tier**:
  - 100 GB bandwidth/month
  - 300 build minutes/month
  - Custom domains
  - SSL certificates

- **Pro Tier** ($19/month):
  - 1 TB bandwidth/month
  - 25,000 build minutes/month

### Estimated Monthly Costs:
- **Small usage** (< 10,000 visitors/month): **FREE**
- **Medium usage** (10,000-100,000 visitors/month): **$20/month**
- **High usage** (> 100,000 visitors/month): **$20-50/month**

---

## 🔍 Monitoring & Analytics

### Add Google Analytics (Optional)

1. **Get GA4 Tracking ID**: https://analytics.google.com/

2. **Add to `app/layout.tsx`**:

```typescript
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

---

## 🆘 Troubleshooting

### Site Not Loading
1. Check build logs in Vercel/Netlify dashboard
2. Verify all dependencies are in `package.json`
3. Check for TypeScript errors
4. Ensure environment variables are set correctly

### Domain Not Working
1. Wait 1-2 hours for DNS propagation
2. Verify DNS records are correct
3. Check domain registrar settings
4. Use https://dnschecker.org to verify DNS propagation

### Build Failures
1. Check build logs for errors
2. Test build locally: `npm run build`
3. Fix any TypeScript or linting errors
4. Ensure all imports are correct

### API Not Working in Production
1. Verify environment variables are set in Vercel/Netlify
2. Check API key is valid
3. Verify API URL is correct
4. Check browser console for errors

---

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Next.js Docs**: https://nextjs.org/docs
- **DNS Help**: https://dnschecker.org

---

## 🎉 Quick Start Summary

**Fastest way to deploy (5 minutes):**

1. Push code to GitHub
2. Sign up at https://vercel.com
3. Import your GitHub repository
4. Click "Deploy"
5. Add your custom domain in settings
6. Update DNS at your domain registrar
7. Done! Your calculator is live 🚀

**Your calculator will be accessible at:**
- Vercel URL: `https://payroll-calculator-xxx.vercel.app`
- Your domain: `https://calculator.yourdomain.com`

---

**Need help?** Let me know which deployment option you choose and I can provide more specific guidance!
