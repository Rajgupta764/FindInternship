# 🚀 Render Deployment Guide for FindInternship

This guide provides step-by-step instructions to deploy your MERN internship portal on Render.

---

## 📋 Prerequisites

Before you start, ensure you have:
- ✅ GitHub account with your project pushed
- ✅ Render.com account (free tier available)
- ✅ MongoDB Atlas cluster created
- ✅ Razorpay credentials (optional for payment testing)

**Sign up for Render:** https://render.com/

---

## 🔧 Part 1: Deploy Backend on Render

### Step 1: Create a New Web Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Choose **"Connect a repository"**
   - If first time: Authorize GitHub and select your repository
   - Select: `internship-portal` repository

### Step 2: Configure Backend Service

Fill in the following details:

| Field | Value |
|-------|-------|
| **Name** | `internship-portal-backend` |
| **Environment** | `Node` |
| **Region** | `Singapore` (or closest to you) |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |

**Screenshot reference:**
```
Root Directory: backend
Build Command: npm install
Start Command: node server.js
```

### Step 3: Add Environment Variables

Scroll down to **"Environment"** section and add:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/Findinternship
JWT_SECRET=your_secret_key_here
PORT=5000
RAZORPAY_KEY_ID=your_key_id (optional)
RAZORPAY_KEY_SECRET=your_key_secret (optional)
```

**How to add:**
1. Click **"Add Environment Variable"**
2. Fill in Key and Value
3. Repeat for each variable
4. ⚠️ **Do NOT commit these to GitHub** - Add via Render dashboard only

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Render will automatically build and deploy
3. Wait for deployment to complete (2-5 minutes)
4. You'll get a URL like: `https://internship-portal-backend.onrender.com`

**Copy this URL** - You'll need it for the frontend!

### Step 5: Verify Backend

Open your backend URL in browser:
```
https://internship-portal-backend.onrender.com/api/auth/me
```

You should see:
```json
{"error":"No token"}
```

✅ **This means the backend is working!**

---

## 🎨 Part 2: Deploy Frontend on Render

### Step 1: Update API URL

Before deploying, update your frontend API URL:

**File:** `frontend/src/context/AuthContext.jsx`

Find and replace all instances of:
```javascript
'https://findinternship-eq1.onrender.com'
```

With your backend URL:
```javascript
'https://internship-portal-backend.onrender.com'
```

**Files to update:**
- `frontend/src/context/AuthContext.jsx`
- `frontend/src/pages/Home.jsx`
- `frontend/src/pages/Dashboard.jsx`
- `frontend/src/pages/InternshipDetails.jsx`
- `frontend/src/pages/AdminPanel.jsx`
- `frontend/src/pages/Subscription.jsx`
- `frontend/src/components/InternshipCard.jsx`

**Quick search & replace in VS Code:**
1. Press `Ctrl+Shift+H` (Find and Replace)
2. Find: `https://findinternship-eq1.onrender.com`
3. Replace: `https://internship-portal-backend.onrender.com`
4. Replace All

### Step 2: Commit Changes

```bash
cd frontend
git add .
git commit -m "Update API URL for production deployment"
git push origin main
```

### Step 3: Create Static Site Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Static Site"**
3. Choose **"Connect a repository"**
4. Select: `internship-portal` repository

### Step 4: Configure Frontend Service

Fill in the following details:

| Field | Value |
|-------|-------|
| **Name** | `internship-portal-frontend` |
| **Environment** | `Node` |
| **Region** | `Singapore` (same as backend) |
| **Branch** | `main` |
| **Root Directory** | `frontend` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |

**Screenshot reference:**
```
Root Directory: frontend
Build Command: npm install && npm run build
Publish Directory: dist
```

### Step 5: Deploy Frontend

1. Click **"Create Static Site"**
2. Render will build and deploy
3. Wait for deployment (2-5 minutes)
4. You'll get a URL like: `https://internship-portal-frontend.onrender.com`

✅ **Your frontend is live!**

---

## ✅ Step 3: Test Your Deployment

### Test Backend API

```bash
# Test auth endpoint
curl https://internship-portal-backend.onrender.com/api/auth/me

# Test internships endpoint
curl https://internship-portal-backend.onrender.com/api/internships
```

### Test Frontend

1. Open: `https://internship-portal-frontend.onrender.com`
2. Try registering a new account
3. Try logging in
4. Try browsing internships
5. Check if dashboard works

### Create Admin User

```bash
curl -X POST https://internship-portal-backend.onrender.com/api/admin/setup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "SecurePassword123"
  }'
```

---

## 🔄 Redeploy After Changes

Whenever you make changes:

```bash
# 1. Commit and push to GitHub
git add .
git commit -m "Your commit message"
git push origin main

# 2. Render will automatically redeploy (usually within 2-5 minutes)
# Check deployment status in Render Dashboard
```

---

## 🛠️ Troubleshooting

### Backend Not Connecting to MongoDB

**Error:** `MongoDB connection error`

**Solution:**
1. Check MongoDB Atlas connection string in `.env`
2. Verify IP whitelist in MongoDB Atlas (allow all IPs: `0.0.0.0/0`)
3. Ensure database name matches: `Findinternship`

### Frontend Shows "Failed to load resource"

**Error:** `Failed to load resource: the server responded with a status of 404`

**Solution:**
1. Verify API URL in AuthContext matches your backend URL
2. Check that backend is deployed and running
3. Rebuild frontend: 
   ```bash
   git push origin main
   ```

### CORS Errors

**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution:**
Backend already has CORS enabled, but verify in `backend/server.js`:
```javascript
app.use(cors());
```

### Build Failed

**Error:** `Build failed`

**Solution:**
1. Check build logs in Render dashboard
2. Ensure `package.json` exists in root directory of specified folder
3. Try locally: `npm install && npm run build`
4. Fix errors locally, then push again

---

## 📊 Render Dashboard Features

### Monitor Logs
1. Go to your service
2. Click **"Logs"** tab
3. See real-time logs and errors

### Manage Deploys
1. Click **"Deploys"** tab
2. See deployment history
3. Rollback to previous version if needed

### Update Environment Variables
1. Click **"Environment"** tab
2. Edit variables anytime
3. Service automatically restarts

### View Metrics
1. Click **"Metrics"** tab
2. Monitor CPU, memory, disk usage

---

## 💡 Pro Tips

### 1. Use Free Tier Wisely
- **Free tier:** 750 hours/month (enough for one service running 24/7)
- 2 free web services + 2 static sites included
- No credit card required to start

### 2. Custom Domain
1. Go to Service Settings
2. Add custom domain: `yourdomain.com`
3. Update DNS records at your domain registrar

### 3. Auto-Deploys
- Enable auto-deploy when GitHub branch updates
- Go to Service → Settings → Auto-Deploy

### 4. Database Backups
- Use MongoDB Atlas backup feature
- Set automatic daily backups in MongoDB

### 5. Environment Variables Security
- Never commit `.env` to GitHub
- Always add sensitive data via Render dashboard
- Use different keys for dev and production

---

## 🔒 Production Checklist

Before going live, verify:

- ✅ All environment variables set in Render
- ✅ MongoDB Atlas allows all IPs (`0.0.0.0/0`)
- ✅ Frontend API URL points to production backend
- ✅ CORS is enabled in backend
- ✅ JWT_SECRET is strong and unique
- ✅ Password hashing is working
- ✅ No console.log with sensitive data
- ✅ Error handling is proper
- ✅ HTTPS is enforced (Render does this automatically)

---

## 📞 Getting Help

### Render Support
- **Docs:** https://render.com/docs
- **Status:** https://status.render.com/
- **Community:** https://community.render.com/

### Common Issues & Solutions

**Service keeps restarting:**
- Check logs for errors
- Verify environment variables are correct
- Ensure Start Command is correct

**Slow performance:**
- Check if MongoDB Atlas is in same region
- Monitor metrics in Render dashboard
- Consider upgrading from free tier

**502 Bad Gateway:**
- Service might be crashing
- Check error logs
- Verify all dependencies are installed

---

## 🎉 Deployment Complete!

### Your URLs:
- **Frontend:** `https://internship-portal-frontend.onrender.com`
- **Backend:** `https://internship-portal-backend.onrender.com`
- **MongoDB:** Configured in backend environment variables
- **Admin Panel:** `/admin` (login required)

### Next Steps:
1. Share your live app with friends
2. Add more internships via admin panel
3. Test all features thoroughly
4. Monitor logs for errors
5. Consider upgrading from free tier for production

---

## 🚀 Advanced: Custom Domain Setup

### Add Your Own Domain

1. **Purchase Domain** (GoDaddy, Namecheap, etc.)

2. **In Render Dashboard:**
   - Go to your service
   - Click "Settings"
   - Scroll to "Custom Domain"
   - Enter your domain: `yourdomain.com`

3. **Update DNS:**
   - Render will show you DNS settings to add
   - Go to your domain registrar (GoDaddy, etc.)
   - Add the CNAME record provided by Render
   - Wait 24-48 hours for DNS propagation

4. **SSL Certificate:**
   - Render automatically provides free SSL
   - HTTPS enabled by default ✅

---

## 📈 Scaling for Growth

As your app grows:

1. **Upgrade to Paid Tier:**
   - More resources
   - Better performance
   - Priority support

2. **Separate Database Server:**
   - Keep MongoDB Atlas (it's already in cloud)
   - Consider MongoDB Premium for production

3. **CDN for Frontend:**
   - Render Static Sites already include CDN
   - Your frontend is cached globally

4. **Load Balancing:**
   - Upgrade to paid Web Service
   - Enable load balancing

---

**Congratulations! Your internship portal is now live on Render! 🎉**

For questions or issues, refer to the troubleshooting section or check Render documentation.
