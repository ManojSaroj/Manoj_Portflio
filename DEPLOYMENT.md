# Vercel Deployment Guide

## Prerequisites

1. **GitHub Account** - Your code should be on GitHub
2. **Vercel Account** - Sign up at [vercel.com](https://vercel.com) (free)

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   git branch -M main
   git remote add origin https://github.com/ManojSaroj/Manoj_Portflio.git
   git push -u origin main
   ```

2. **Go to Vercel Dashboard**
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New..." → "Project"

3. **Import your repository**
   - Connect your GitHub account if not already connected
   - Select the `Manoj_Portflio` repository
   - Click "Import"

4. **Configure Project**
   - **Framework Preset**: Vite (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

5. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)
   - Your site will be live at `your-project-name.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd /Users/lavshashank/Desktop/Manoj_Portflio
   vercel
   ```

4. **Follow the prompts**
   - Link to existing project or create new
   - Confirm settings
   - Deploy!

5. **For production deployment**
   ```bash
   vercel --prod
   ```

## Post-Deployment

### 1. Custom Domain (Optional)
- Go to your project settings in Vercel
- Navigate to "Domains"
- Add your custom domain
- Follow DNS configuration instructions

### 2. Environment Variables (if needed)
- Go to Project Settings → Environment Variables
- Add any required environment variables

### 3. Update Resume Path
- The resume PDF is in the `public` folder
- It will be accessible at: `https://your-domain.vercel.app/updatedResumeManoj.pdf`

## Important Notes

✅ **Already Configured:**
- `vercel.json` with proper routing for React Router
- Resume PDF in `public` folder
- Build configuration in `package.json`
- All static assets properly set up

✅ **Automatic Deployments:**
- Every push to `main` branch will trigger a new deployment
- Preview deployments for pull requests

## Troubleshooting

### Issue: 404 on page refresh
**Solution**: Already handled in `vercel.json` with rewrites configuration

### Issue: Resume not downloading
**Solution**: Make sure `updatedResumeManoj.pdf` is in the `public` folder

### Issue: Build fails
**Solution**: 
- Check Node.js version (Vercel uses Node 18.x by default)
- Ensure all dependencies are in `package.json`
- Check build logs in Vercel dashboard

## Quick Commands

```bash
# Build locally to test
npm run build

# Preview production build
npm run preview

# Deploy to Vercel
vercel

# Deploy to production
vercel --prod
```

## Support

- Vercel Docs: https://vercel.com/docs
- Vercel Discord: https://vercel.com/discord

---

**Your portfolio will be live in minutes! 🚀**

