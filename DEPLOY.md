# 🚀 Deployment Guide for TinyHost

Complete guide to deploy SafeLinker on TinyHost.

## 📋 Quick Start (Easiest Method)

### Option 1: Separate Frontend and Backend (Recommended)

**Backend:**
1. Upload the `backend` folder to TinyHost Node.js hosting
2. TinyHost will automatically run `npm install` and `npm start`
3. Your backend URL will be: `https://your-backend.tinyhost.com`

**Frontend:**
1. Open `frontend/script.js`
2. Change line 3-5 to:
```javascript
const API_URL = 'https://your-backend.tinyhost.com/api/scan';
```
3. Upload all files from `frontend` folder to TinyHost static hosting
4. Visit your frontend URL and test!

### Option 2: Single Domain (Backend serves Frontend)

1. Upload `backend` folder AND `frontend` folder together
2. In `backend/src/index.ts`, uncomment lines 21-22:
```typescript
const frontendPath = path.join(process.cwd(), '../frontend');
app.use(express.static(frontendPath));
```
3. Move API routes AFTER static files, or use this order:
```typescript
// Static files first
app.use(express.static(frontendPath));

// Then API routes
app.post('/api/scan', ...);
```
4. In `frontend/script.js`, keep relative URL:
```javascript
const API_URL = '/api/scan';
```
5. Deploy and access everything from one domain!

## 🔧 Detailed Backend Setup

### Step 1: Prepare Backend

```bash
cd backend
npm install
npm run build
```

### Step 2: Configure Environment (Optional)

Create `.env` file in backend folder:
```env
PORT=3001
CORS_ORIGIN=https://your-frontend.tinyhost.com
```

### Step 3: Deploy to TinyHost

1. Upload entire `backend` folder
2. TinyHost settings:
   - **Start command**: `npm start` or `node dist/index.js`
   - **Node version**: 18.x or higher
   - TinyHost automatically sets `PORT` environment variable

### Step 4: Test Backend

Visit: `https://your-backend.tinyhost.com/health`

Should return: `{"status": "ok"}`

## 🎨 Frontend Setup

### Step 1: Configure API URL

Edit `frontend/script.js`:

**For separate domains:**
```javascript
const API_URL = 'https://your-backend.tinyhost.com/api/scan';
```

**For same domain:**
```javascript
const API_URL = '/api/scan';
```

### Step 2: Deploy

1. Upload `index.html`, `style.css`, `script.js` to static hosting
2. All files should be in the same directory
3. Visit your frontend URL

## ✅ Checklist

- [ ] Backend is built (`npm run build` in backend folder)
- [ ] `.env` file is configured with correct CORS origins
- [ ] Backend is accessible at `/health` endpoint
- [ ] Frontend `script.js` has correct API_URL
- [ ] All frontend files are uploaded
- [ ] CORS is configured correctly in backend

## 🐛 Troubleshooting

**CORS errors:**
- Make sure your frontend domain is in `CORS_ORIGIN` environment variable
- Check backend logs for CORS errors

**404 on frontend:**
- Make sure `index.html` is in the root of static hosting
- Check that all file paths are relative (no absolute paths)

**Backend not starting:**
- Check that `dist/index.js` exists (run `npm run build`)
- Verify Node.js version (18+ required)
- Check TinyHost logs for errors

**API not responding:**
- Verify backend URL is correct in frontend `script.js`
- Test backend directly: `https://your-backend.tinyhost.com/health`
- Check CORS configuration

## 📞 Need Help?

Make sure:
1. Backend port is correctly set
2. Frontend API URL matches backend domain
3. CORS origins include your frontend domain
4. All dependencies are installed (`node_modules` should be uploaded or installed on server)

