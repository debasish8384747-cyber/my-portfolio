# Cloudflare Pages Deployment Setup Guide

## Quick Setup Steps

### 1. Get Your Cloudflare Credentials
- Go to https://dash.cloudflare.com/profile/api-tokens
- Copy your **Account ID** (shown on the right sidebar)
- Create a new API Token with these permissions:
  - **Account** → Cloudflare Pages → Edit
  - **Account** → Workers Scripts → Edit
  - **User** → User Details → Read

### 2. Add GitHub Secrets
In your GitHub repo, go to **Settings → Secrets and variables → Actions** and add:

- `CLOUDFLARE_API_TOKEN`: Your API token from step 1
- `CLOUDFLARE_ACCOUNT_ID`: Your Account ID from step 1

### 3. Push to GitHub
```bash
git add .
git commit -m "Add Cloudflare Pages deployment"
git push origin main
```

The GitHub Action will automatically:
1. Install dependencies
2. Build your project
3. Deploy to Cloudflare Pages

### 4. Check Deployment Status
- Go to https://dash.cloudflare.com/
- Navigate to **Pages**
- Find your `debasish-portfolio` project
- View deployment status and live URL

### 5. Add Custom Domain (Optional)
In Cloudflare Pages project settings, you can:
- Add a custom domain (if you own one)
- Set up automatic deployments
- Configure environment variables

## Troubleshooting

**If deployment fails:**
1. Check GitHub Actions logs: Go to your repo → Actions tab
2. Verify API Token has correct permissions
3. Ensure Account ID is correct
4. Check that your build command works locally: `npm run build`

## Environment Variables

If your app needs env variables, add them in:
- GitHub Actions: Add to repository secrets
- Cloudflare Pages: Add in project settings → Environment variables

---

**Your Project Details:**
- GitHub Repo: https://github.com/debasish8384747-cyber/my-portfolio
- Project Name: `debasish-portfolio`
- Build Command: `npm run build`
- Output Directory: `dist/client`
