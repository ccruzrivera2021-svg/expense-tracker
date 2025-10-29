# ⚡ Quick Start - Deploy in 5 Minutes

## 🚀 Deploy Your Expense Tracker to Netlify

### Step 1: Push to GitHub (2 minutes)

```bash
chmod +x git-push.sh
./git-push.sh
```

**When prompted, enter:**
```
your-username/expense-tracker
```

Example: `ccruzrivera2021-svg/expense-tracker`

### Step 2: Deploy to Netlify (3 minutes)

1. Go to **https://app.netlify.com/**
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** → Select your repository
4. Click **"Deploy site"** (settings auto-fill from `netlify.toml`)
5. Wait ~2 minutes ⏱️
6. **Done!** Your site is live at `https://[random-name].netlify.app` 🎉

### Step 3: Customize (Optional)

- **Custom URL:** Site settings → Domain management → Change site name
- **Custom Domain:** Add your own domain with free HTTPS

---

## ✅ What's Configured

- ✅ **netlify.toml** - Build & deploy settings
- ✅ **public/_redirects** - SPA routing support
- ✅ **.gitignore** - Comprehensive ignore rules
- ✅ **Optimized build** - Code splitting for performance

## 📊 Your Live App Will Have

- Interactive dashboard with charts
- 10 expense categories
- Add/edit/delete expenses
- Local storage persistence
- Responsive design
- Smooth animations

## 🆘 Troubleshooting

**Build fails?**
- Run `npm run build` locally first
- Check build logs in Netlify

**404 errors?**
- `netlify.toml` and `public/_redirects` handle this automatically

**Blank page?**
- Check browser console
- Verify `dist` folder is published

## 📚 More Info

- **Detailed guide:** `DEPLOYMENT_GUIDE.md`
- **Checklist:** `DEPLOYMENT_CHECKLIST.md`
- **Full setup:** `NETLIFY_READY.md`

---

**That's it! Your expense tracker will be live in minutes.** 🚀
