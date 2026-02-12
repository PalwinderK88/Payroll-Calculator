# ngrok Setup Guide - Make Your App Live Temporarily

This guide will help you expose your locally running payroll calculator app to the internet using ngrok.

## Prerequisites
- Your Next.js app should be running on `localhost:3000`
- Windows 11 system

## Step 1: Install ngrok

### Option A: Using Chocolatey (Recommended)
If you have Chocolatey installed:
```bash
choco install ngrok
```

### Option B: Manual Installation
1. Go to https://ngrok.com/download
2. Download the Windows version (ZIP file)
3. Extract the ZIP file to a folder (e.g., `C:\ngrok`)
4. Add the folder to your system PATH or use the full path when running ngrok

### Option C: Using Scoop
If you have Scoop installed:
```bash
scoop install ngrok
```

## Step 2: Sign Up and Get Auth Token (Free)

1. Go to https://dashboard.ngrok.com/signup
2. Sign up for a free account
3. Go to https://dashboard.ngrok.com/get-started/your-authtoken
4. Copy your authtoken
5. Run this command to add your authtoken:
```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN_HERE
```

## Step 3: Start Your App (Already Running!)

Your Next.js app is already running on port 3000. If you need to start it manually:
```bash
npm run dev
```

## Step 4: Start ngrok Tunnel

Open a new terminal and run:
```bash
ngrok http 3000
```

Or if you installed manually and didn't add to PATH:
```bash
C:\ngrok\ngrok.exe http 3000
```

## Step 5: Get Your Public URL

After running ngrok, you'll see output like:
```
Session Status                online
Account                       your-email@example.com
Version                       3.x.x
Region                        United States (us)
Forwarding                    https://xxxx-xx-xx-xx-xx.ngrok-free.app -> http://localhost:3000
```

The URL after "Forwarding" (e.g., `https://xxxx-xx-xx-xx-xx.ngrok-free.app`) is your public URL!

## Important Notes

### Free Tier Limitations:
- ✅ HTTPS enabled by default
- ✅ Random URL each time (unless you upgrade)
- ✅ No time limit on sessions
- ⚠️ Connection closes when you stop ngrok
- ⚠️ URL changes each time you restart ngrok

### Security Tips:
- 🔒 Only share the URL with people you trust
- 🔒 The tunnel is temporary - it closes when you stop ngrok
- 🔒 Don't commit sensitive data or API keys
- 🔒 Monitor the ngrok terminal for incoming requests

### Keeping It Running:
- Keep both terminals open:
  - Terminal 1: `npm run dev` (Next.js app)
  - Terminal 2: `ngrok http 3000` (ngrok tunnel)
- Closing either terminal will stop that service

## Quick Commands Reference

### Start the app:
```bash
npm run dev
```

### Start ngrok tunnel:
```bash
ngrok http 3000
```

### Start ngrok with custom subdomain (paid feature):
```bash
ngrok http 3000 --subdomain=my-payroll-app
```

### View ngrok web interface:
Open http://localhost:4040 in your browser to see:
- Request/response details
- Traffic inspection
- Replay requests

## Troubleshooting

### Port 3000 already in use:
Your app is already running! Just start ngrok in a new terminal.

### ngrok command not found:
- Make sure you completed the installation
- Try using the full path: `C:\ngrok\ngrok.exe http 3000`
- Or add ngrok to your PATH environment variable

### "Failed to start tunnel":
- Check your internet connection
- Verify your authtoken is configured: `ngrok config check`
- Try running: `ngrok config add-authtoken YOUR_TOKEN`

### Connection refused:
- Make sure your Next.js app is running on port 3000
- Check if the app is accessible at http://localhost:3000

## Alternative: Using npm package (No installation needed)

You can also use ngrok via npm without installing it globally:

```bash
npx ngrok http 3000
```

This will download and run ngrok temporarily.

## Stopping Everything

1. Stop ngrok: Press `Ctrl+C` in the ngrok terminal
2. Stop the app: Press `Ctrl+C` in the Next.js terminal

## Next Steps

Once ngrok is running:
1. Copy the public URL from the ngrok terminal
2. Share it with anyone who needs to access your app
3. They can access your payroll calculator from anywhere!

---

**Need help?** Check the ngrok documentation at https://ngrok.com/docs
