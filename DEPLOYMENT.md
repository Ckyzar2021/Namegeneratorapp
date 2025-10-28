# Deployment Guide - Business Name Generator

## Netlify Deployment

### Prerequisites
- GitHub account
- Netlify account (free tier works great)
- Git installed locally

### Step 1: Prepare Your Repository

1. **Initialize Git** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Business Name Generator"
```

2. **Create GitHub Repository**:
   - Go to GitHub and create a new repository
   - Name it something like `business-name-generator`
   - Don't initialize with README (you already have one)

3. **Push to GitHub**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/business-name-generator.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Netlify

#### Option A: Manual Deploy via Netlify UI

1. **Log in to Netlify**: https://app.netlify.com
2. **Click "Add new site" → "Import an existing project"**
3. **Connect to GitHub**:
   - Authorize Netlify to access your GitHub
   - Select your repository
4. **Configure Build Settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18 or higher (set in Environment Variables if needed)
5. **Click "Deploy site"**

#### Option B: Netlify CLI Deploy

1. **Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**:
```bash
netlify login
```

3. **Initialize Netlify**:
```bash
netlify init
```

4. **Deploy**:
```bash
netlify deploy --prod
```

### Step 3: Configure Custom Domain (Optional)

1. Go to **Site settings → Domain management**
2. Click **Add custom domain**
3. Follow DNS configuration instructions
4. Enable HTTPS (automatic with Netlify)

### Build Configuration

The project includes:
- ✅ `netlify.toml` - Main configuration file
- ✅ `_redirects` - Client-side routing support
- ✅ `public/_headers` - Security and caching headers
- ✅ `.gitignore` - Comprehensive ignore rules

### Environment Variables

If you need environment variables:
1. Go to **Site settings → Environment variables**
2. Add your variables (e.g., API keys)
3. Redeploy the site

### Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch triggers automatic deployment
- Pull requests create deploy previews
- Rollback to previous deploys anytime

### Post-Deployment Checklist

- [ ] Test all features on live site
- [ ] Verify name generation works
- [ ] Check availability checker functionality
- [ ] Test favorites save/load
- [ ] Verify responsive design on mobile
- [ ] Check all navigation links
- [ ] Test social sharing (if added)

### Troubleshooting

**Build fails:**
- Check Node version (should be 18+)
- Verify all dependencies in `package.json`
- Check build logs in Netlify dashboard

**404 errors on routes:**
- Ensure `_redirects` file is in place
- Verify `netlify.toml` has redirect rules

**Slow load times:**
- Enable Netlify's asset optimization
- Check bundle size with `npm run build`
- Consider code splitting if needed

### Performance Optimization

Netlify automatically provides:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Asset optimization
- ✅ Brotli compression
- ✅ HTTP/2 support

### Monitoring

- **Analytics**: Enable Netlify Analytics in site settings
- **Forms**: Can add Netlify Forms for user feedback
- **Functions**: Can add serverless functions if needed

### Cost

- **Free tier includes**:
  - 100 GB bandwidth/month
  - 300 build minutes/month
  - Unlimited sites
  - HTTPS included
  - Deploy previews

### Support

- Netlify Docs: https://docs.netlify.com
- Netlify Community: https://answers.netlify.com
- Status: https://www.netlifystatus.com

---

## Alternative: Deploy to Vercel

If you prefer Vercel:

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Build command: `npm run build`
5. Output directory: `dist`

---

## Alternative: Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Update `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/repository-name/',
     plugins: [react()],
   })
   ```
4. Run: `npm run deploy`

---

**Happy Deploying! 🚀**
