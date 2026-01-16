# Deployment Guide for Render.com (Free Tier)

## Prerequisites
- GitHub account
- Render.com account (free)
- Your code pushed to GitHub

## Quick Deploy Steps

### 1. Push to GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Deploy to Render

1. Go to [Render.com](https://render.com) and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure the service:

**Basic Settings:**
- **Name:** `blogger` (or any name you prefer)
- **Region:** Choose closest to you
- **Branch:** `main`
- **Root Directory:** Leave blank
- **Environment:** `Node`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`

**Instance Type:**
- Select **"Free"** tier

### 3. Environment Variables

Add these environment variables in Render dashboard:

```
DATABASE_URL=postgresql://neondb_owner:npg_uM4BhL2wbops@ep-weathered-pond-ahg41rd3-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require

NEXTAUTH_SECRET=fc8d5f3a0a6eb9df8354928374828193

NEXTAUTH_URL=https://YOUR_RENDER_APP_NAME.onrender.com
```

**Important:** Replace `YOUR_RENDER_APP_NAME` in `NEXTAUTH_URL` with your actual Render app name.

### 4. Deploy!

Click **"Create Web Service"** and Render will:
- Clone your repository
- Install dependencies
- Run Prisma migrations
- Build your Next.js app
- Deploy it

Your app will be live at: `https://YOUR_APP_NAME.onrender.com`

## Free Tier Limitations

⚠️ **Note:** Free tier apps on Render:
- Spin down after 15 minutes of inactivity
- Take ~30 seconds to spin up on first request
- Have 750 hours/month (sufficient for hobby projects)

## Updating Your Deployment

Every time you push to GitHub `main` branch, Render will automatically redeploy.

```bash
git add .
git commit -m "Update feature"
git push origin main
```

## Troubleshooting

### Build Fails
- Check build logs in Render dashboard
- Ensure all dependencies are in `package.json`
- Verify environment variables are set

### Database Connection Issues
- Ensure `DATABASE_URL` is correct
- Check if Neon database is active
- Verify SSL mode is set to `require`

### NextAuth Issues
- Make sure `NEXTAUTH_URL` matches your Render URL
- Regenerate `NEXTAUTH_SECRET` if needed: `openssl rand -base64 32`

## Custom Domain (Optional)

1. Go to your service settings in Render
2. Click "Custom Domains"
3. Add your domain
4. Update DNS records as instructed
5. Update `NEXTAUTH_URL` to your custom domain

---

**Your blog is now live! 🎉**
