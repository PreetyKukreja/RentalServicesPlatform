# Deployment Guide

This guide covers deploying the Rental Services Platform to production using Render (Backend) and Vercel (Frontend).

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [MongoDB Setup](#mongodb-setup)
3. [Backend Deployment (Render)](#backend-deployment-render)
4. [Frontend Deployment (Vercel)](#frontend-deployment-vercel)
5. [Environment Variables](#environment-variables)
6. [Post-Deployment](#post-deployment)
7. [Alternative Deployments](#alternative-deployments)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

- GitHub account
- MongoDB Atlas account (for database)
- Render account (for backend)
- Vercel account (for frontend)
- Git installed locally

---

## MongoDB Setup

### Step 1: Create MongoDB Atlas Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in
3. Create a new cluster (Free tier is sufficient)
4. Wait for cluster to be created (5-10 minutes)

### Step 2: Configure Network Access

1. In Atlas dashboard, go to **Network Access**
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** (0.0.0.0/0)
4. Confirm

### Step 3: Create Database User

1. Go to **Database Access**
2. Click **Add New Database User**
3. Choose **Password** authentication
4. Set username and password (save these!)
5. Set privileges to **Read and write to any database**
6. Add user

### Step 4: Get Connection String

1. Go to **Database** → **Connect**
2. Choose **Connect your application**
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with `rental-services`

Example:
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/rental-services?retryWrites=true&w=majority
```

---

## Backend Deployment (Render)

### Step 1: Prepare Repository

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/rental-services-platform.git
git push -u origin main
```

### Step 2: Create Render Account

1. Go to [Render](https://render.com)
2. Sign up using GitHub

### Step 3: Create New Web Service

1. Click **New** → **Web Service**
2. Connect your GitHub repository
3. Select the repository containing your project

### Step 4: Configure Build Settings

**Build Settings:**
- **Name:** `rental-services-backend` (or any name)
- **Root Directory:** `backend`
- **Environment:** `Node`
- **Region:** Choose closest to your users
- **Branch:** `main`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Instance Type:**
- Select **Free** (or paid plan for better performance)

### Step 5: Add Environment Variables

Click **Advanced** → **Add Environment Variable**

Add the following variables:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | A random secure string (use a generator) |
| `JWT_EXPIRE` | `30d` |
| `CLIENT_URL` | Your frontend URL (add after frontend deployment) |
| `PORT` | `5000` |

**Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Step 6: Deploy

1. Click **Create Web Service**
2. Wait for deployment (5-10 minutes)
3. Your backend will be live at: `https://your-service.onrender.com`

### Step 7: Seed Database (Optional)

1. Go to **Shell** tab in Render dashboard
2. Run:
```bash
npm run seed
```

---

## Frontend Deployment (Vercel)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Navigate to Frontend

```bash
cd frontend
```

### Step 3: Create .env.production

```bash
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

### Step 4: Deploy to Vercel

```bash
vercel
```

Follow the prompts:
- **Set up and deploy:** Yes
- **Which scope:** Your account
- **Link to existing project:** No
- **Project name:** rental-services-frontend (or any name)
- **Directory:** `./`
- **Build command:** `npm run build` (auto-detected)
- **Output directory:** `build` (auto-detected)

### Step 5: Add Environment Variable

After deployment:

1. Go to Vercel dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add:
   - **Key:** `REACT_APP_API_URL`
   - **Value:** `https://your-backend-url.onrender.com/api`
   - **Environments:** Production, Preview, Development
5. Click **Save**

### Step 6: Redeploy

```bash
vercel --prod
```

Your frontend will be live at: `https://your-project.vercel.app`

---

## Environment Variables

### Backend (.env)

**Required:**
```env
NODE_ENV=production
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/rental-services
JWT_SECRET=your_64_character_random_string
JWT_EXPIRE=30d
CLIENT_URL=https://your-frontend-url.vercel.app
PORT=5000
```

### Frontend (.env)

**Required:**
```env
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

---

## Post-Deployment

### Step 1: Update Backend CLIENT_URL

1. Go to Render dashboard
2. Select your backend service
3. Go to **Environment**
4. Update `CLIENT_URL` with your Vercel URL
5. Save and wait for redeployment

### Step 2: Test the Application

1. Visit your frontend URL
2. Try registering a new user
3. Test login
4. Browse products
5. Create a booking
6. Test admin features (use seeded admin account)

### Step 3: Custom Domain (Optional)

**For Frontend (Vercel):**
1. Go to project settings
2. Click **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions

**For Backend (Render):**
1. Upgrade to paid plan
2. Go to **Settings** → **Custom Domain**
3. Add domain and configure DNS

---

## Alternative Deployments

### Alternative 1: Backend on Railway

1. Go to [Railway](https://railway.app)
2. Sign up with GitHub
3. Click **New Project** → **Deploy from GitHub repo**
4. Select repository
5. Add environment variables
6. Deploy

### Alternative 2: Frontend on Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build frontend:
```bash
cd frontend
npm run build
```

3. Deploy:
```bash
netlify deploy
```

4. Follow prompts and deploy `build` folder

5. Add environment variable in Netlify dashboard

### Alternative 3: Both on Heroku

**Backend:**
1. Create Heroku app
2. Add MongoDB addon or use Atlas
3. Configure environment variables
4. Deploy using Git

**Frontend:**
1. Create separate Heroku app
2. Add Node.js buildpack
3. Configure environment variables
4. Deploy using Git

---

## Troubleshooting

### Backend Issues

**Problem:** MongoDB connection fails
- **Solution:** Check MONGO_URI is correct
- Ensure IP whitelist includes 0.0.0.0/0 in MongoDB Atlas

**Problem:** JWT errors
- **Solution:** Ensure JWT_SECRET is set in environment variables
- Check JWT_SECRET is same across all instances

**Problem:** CORS errors
- **Solution:** Update CLIENT_URL in backend .env
- Ensure frontend URL is correct

### Frontend Issues

**Problem:** API calls fail
- **Solution:** Check REACT_APP_API_URL is correct
- Ensure backend is deployed and running
- Check browser console for errors

**Problem:** Environment variables not working
- **Solution:** Rebuild and redeploy after adding env vars
- Ensure variable names start with REACT_APP_

**Problem:** Blank page after deployment
- **Solution:** Check build logs for errors
- Ensure all dependencies are in package.json
- Clear browser cache

### General Issues

**Problem:** 503 Service Unavailable
- **Solution:** Wait a few minutes (cold start on free tier)
- Check service logs

**Problem:** Database not seeding
- **Solution:** Ensure connection string is correct
- Check MongoDB Atlas network access
- Run seed command in backend shell

---

## Performance Optimization

### Backend

1. **Enable compression:**
```bash
npm install compression
```

Add to server.js:
```javascript
const compression = require('compression');
app.use(compression());
```

2. **Add rate limiting:**
```bash
npm install express-rate-limit
```

3. **Use MongoDB indexes** (already configured in models)

### Frontend

1. **Code splitting** (already implemented with React lazy loading)

2. **Image optimization:**
- Use WebP format
- Implement lazy loading
- Use CDN for images

3. **Enable caching:**
Add to `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/static/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## Monitoring

### Render

- View logs in **Logs** tab
- Monitor metrics in **Metrics** tab
- Set up alerts in **Settings**

### Vercel

- View deployment logs in dashboard
- Monitor analytics
- Set up error tracking

### MongoDB Atlas

- Monitor database performance
- Set up alerts for connection issues
- View query performance

---

## Security Checklist

- ✅ Environment variables not committed to Git
- ✅ Strong JWT secret (64+ characters)
- ✅ MongoDB network access configured
- ✅ CORS properly configured
- ✅ Password hashing enabled
- ✅ Input validation on all routes
- ✅ HTTPS enabled (automatic on Render & Vercel)
- ✅ Error messages don't expose sensitive info

---

## Backup Strategy

### MongoDB Backups

1. MongoDB Atlas provides automatic backups (Free tier: 1 backup/day)
2. Manual backup:
```bash
mongodump --uri="mongodb+srv://..." --out=./backup
```

3. Restore:
```bash
mongorestore --uri="mongodb+srv://..." ./backup
```

---

## Scaling

### When to Scale

- Response time > 1 second
- Memory usage > 80%
- CPU usage > 70%
- Error rate > 1%

### How to Scale

**Render:**
1. Upgrade instance type
2. Enable autoscaling
3. Add CDN

**Vercel:**
1. Upgrade plan for better performance
2. Edge caching automatically enabled

**MongoDB:**
1. Upgrade cluster tier
2. Add read replicas
3. Enable sharding for large datasets

---

## Maintenance

### Regular Tasks

**Weekly:**
- Review error logs
- Check performance metrics
- Monitor database size

**Monthly:**
- Update dependencies
- Review user feedback
- Optimize slow queries

**Quarterly:**
- Security audit
- Database cleanup
- Performance testing

---

## Support

For deployment issues:
- **Render:** https://render.com/docs
- **Vercel:** https://vercel.com/docs
- **MongoDB Atlas:** https://docs.atlas.mongodb.com

---

**Congratulations! Your Rental Services Platform is now live! 🎉**
