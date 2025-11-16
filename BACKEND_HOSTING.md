# 🚀 How to Host Backend (TinyHost only supports static files)

Since TinyHost only supports HTML/CSS/JS (static files), you need to host the backend separately on a Node.js hosting service.

## 🎯 Quick Solution - Free Node.js Hosting Options:

### Option 1: Render.com (Recommended - Free)
1. Go to [render.com](https://render.com) and sign up (free)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository OR upload `backend` folder
4. Settings:
   - **Build Command**: `cd backend && npm install && npm run build`
   - **Start Command**: `cd backend && node dist/index.js`
   - **Environment**: Node
5. Click "Create Web Service"
6. Wait for deployment (takes 2-3 minutes)
7. Your backend URL will be: `https://your-app.onrender.com`
8. Update `frontend/config.js` with this URL

### Option 2: Railway.app (Free tier available)
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub" or "Empty Project"
3. Upload `backend` folder
4. Railway auto-detects Node.js
5. Set start command: `npm start`
6. Get your URL: `https://your-app.up.railway.app`
7. Update `frontend/config.js`

### Option 3: Fly.io (Free tier)
1. Install Fly CLI: `npm install -g @fly/cli`
2. Go to [fly.io](https://fly.io) and sign up
3. In `backend` folder, run: `fly launch`
4. Follow prompts
5. Deploy: `fly deploy`
6. Get URL and update `frontend/config.js`

### Option 4: Heroku (Free tier removed, but cheap)
1. Install Heroku CLI
2. Create account on [heroku.com](https://heroku.com)
3. In `backend` folder:
   ```bash
   heroku create your-app-name
   git push heroku main
   ```
4. Get URL and update `frontend/config.js`

## 📝 Step-by-Step: Render.com (Easiest)

1. **Sign up** at render.com (free, with GitHub or email)

2. **Create new Web Service**:
   - Click "New +" → "Web Service"
   - Connect GitHub repo (or use "Public Git repository")

3. **If using GitHub**:
   - Select your repository
   - Root Directory: `backend`
   - Build Command: `npm install && npm run build`
   - Start Command: `node dist/index.js`

4. **If uploading manually**:
   - Use "Manual Deploy"
   - Upload `backend` folder as ZIP
   - Same build/start commands

5. **Environment Variables** (optional):
   - Add if needed:
     - `PORT` (usually auto-set)
     - `CORS_ORIGIN` (your TinyHost frontend URL)

6. **Deploy** and wait 2-3 minutes

7. **Get your URL**: `https://your-app-name.onrender.com`

8. **Update frontend**:
   - Open `frontend/config.js`
   - Change line with `API_URL` to your Render URL:
   ```javascript
   API_URL: 'https://your-app-name.onrender.com/api/scan'
   ```

9. **Upload frontend to TinyHost** (only HTML/CSS/JS files)

## ✅ Testing

1. **Test backend**: Visit `https://your-backend.onrender.com/health`
   - Should return: `{"status": "ok"}`

2. **Test API**: `https://your-backend.onrender.com/api/scan`
   - POST request with `{"url": "google.com"}`
   - Should return scan results

3. **Test frontend**: Upload to TinyHost and test scanning

## 🔧 Troubleshooting

**Backend not responding:**
- Check Render logs (Logs tab)
- Verify build command completed successfully
- Make sure `dist/index.js` exists after build

**CORS errors:**
- Add your TinyHost frontend URL to CORS_ORIGIN in Render environment variables
- Or modify `backend/src/index.ts` to allow your domain

**Slow first request:**
- Render free tier "spins down" after 15 minutes of inactivity
- First request may take 30-50 seconds (wake up time)
- This is normal for free tier

## 💡 Pro Tips

1. **Always test backend separately** before connecting frontend
2. **Use Render.com** - it's the easiest and most reliable free option
3. **Keep backend URL in config.js** - easy to update if needed
4. **Monitor Render logs** if something doesn't work

---

**Remember**: TinyHost = Static files only (frontend)
**Backend needs**: Render, Railway, Fly.io, or similar Node.js hosting

