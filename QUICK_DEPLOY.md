# ⚡ Quick Deploy - 5 Minutes to Production

Follow these exact steps to deploy your Global Payroll Calculator to production.

## 🚀 Step-by-Step Deployment

### Step 1: Push to GitHub (2 minutes)

Open your terminal in the project folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Global Payroll Calculator - Ready for deployment"
```

Now create a repository on GitHub:
1. Go to https://github.com/new
2. Repository name: `payroll-calculator`
3. Make it **Private** (recommended) or Public
4. **Don't** initialize with README (you already have files)
5. Click **"Create repository"**

Then push your code:

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/payroll-calculator.git
git branch -M main
git push -u origin main
```

✅ **Your code is now on GitHub!**

---

### Step 2: Deploy to Vercel (2 minutes)

1. **Go to**: https://vercel.com/signup
2. **Click**: "Continue with GitHub"
3. **Authorize** Vercel to access your GitHub
4. **Click**: "Import Project"
5. **Find** your `payroll-calculator` repository
6. **Click**: "Import"
7. **Click**: "Deploy" (don't change any settings)

⏳ **Wait 2-3 minutes...**

✅ **Your site is LIVE!** You'll get a URL like: `https://payroll-calculator-abc123.vercel.app`

---

### Step 3: Connect Your Domain (1 minute)

1. **In Vercel Dashboard**:
   - Click on your project
   - Go to **"Settings"** tab
   - Click **"Domains"** in sidebar
   - Click **"Add"**
   - Enter your domain: `calculator.yourdomain.com`
   - Click **"Add"**

2. **Vercel will show you DNS instructions**:
   ```
   Type: CNAME
   Name: calculator
   Value: cname.vercel-dns.com
   ```

3. **Go to your domain registrar** (GoDaddy, Namecheap, etc.):
   - Find **DNS Settings** or **DNS Management**
   - **Add new CNAME record** with the values above
   - **Save**

4. **Wait 10-60 minutes** for DNS to propagate

✅ **Your calculator is now live at your custom domain!**

---

## 🎯 That's It! You're Done!

Your Global Payroll Calculator is now:
- ✅ Hosted on Vercel's global CDN
- ✅ Accessible at your custom domain
- ✅ Has free SSL certificate (HTTPS)
- ✅ Auto-deploys when you push to GitHub
- ✅ Scales automatically with traffic

---

## 🔄 How to Update Your Site

Whenever you want to make changes:

```bash
# Make your changes in the code
# Then:

git add .
git commit -m "Description of your changes"
git push origin main

# Vercel automatically deploys the update in 2-3 minutes!
```

---

## 📱 Test Your Live Site

Visit your domain and test:
- [ ] Calculator loads
- [ ] Select different countries
- [ ] Enter salary amounts
- [ ] View results
- [ ] Test on mobile phone
- [ ] Test on tablet
- [ ] Share with colleagues

---

## 🆘 Common Issues

### "Repository not found"
- Make sure you created the GitHub repository
- Check the repository name matches
- Verify you're using the correct GitHub username

### "Build failed"
- Check the build logs in Vercel dashboard
- Run `npm run build` locally to test
- Fix any errors shown

### "Domain not working"
- Wait 1-2 hours for DNS propagation
- Verify DNS records are correct
- Use https://dnschecker.org to check DNS status
- Make sure you're using HTTPS (https://) not HTTP

### "Environment variables not working"
- Add them in Vercel: Settings → Environment Variables
- Redeploy after adding variables
- Check variable names match exactly

---

## 💡 Pro Tips

1. **Use a subdomain**: `calculator.yourdomain.com` is easier than root domain
2. **Test first**: Visit the Vercel URL before connecting your domain
3. **Enable analytics**: Add Google Analytics to track usage
4. **Monitor**: Check Vercel dashboard for traffic and errors
5. **Backup**: Your code is safe on GitHub - you can always redeploy

---

## 🎉 Success!

Once deployed, anyone can access your calculator at:
- `https://calculator.yourdomain.com`

Share it with:
- Your team
- Your clients
- Your website visitors
- Social media

---

**Need help?** The full deployment guide is in `DEPLOYMENT_GUIDE.md`
