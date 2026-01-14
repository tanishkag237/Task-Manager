# Deployment Guide

## Backend Deployment (Render)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to https://render.com and sign up/login
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `backend` folder (or root if you want)
   - Configure:
     - **Name**: `taskmanager-backend` (or your choice)
     - **Region**: Choose closest to you
     - **Branch**: `main`
     - **Root Directory**: `backend`
     - **Runtime**: `Python 3`
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Add Environment Variables:
     - `SECRET_KEY`: (generate a secure random key)
     - `DATABASE_URL`: `sqlite:///./taskmanager.db`
     - `ACCESS_TOKEN_EXPIRE_MINUTES`: `30`
   - Click "Create Web Service"

3. **Note your backend URL**
   - After deployment, you'll get a URL like: `https://taskmanager-backend.onrender.com`
   - Copy this URL - you'll need it for frontend deployment

## Frontend Deployment (Vercel)

1. **Deploy on Vercel**
   - Go to https://vercel.com and sign up/login with GitHub
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Next.js (auto-detected)
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build` (auto-detected)
     - **Output Directory**: `.next` (auto-detected)

2. **Add Environment Variable**
   - In Vercel project settings → Environment Variables
   - Add:
     - **Name**: `NEXT_PUBLIC_API_URL`
     - **Value**: `https://taskmanager-backend.onrender.com/api` (use your actual Render URL)
     - **Environment**: Production, Preview, Development (select all)
   - Click "Save"

3. **Redeploy**
   - Go to "Deployments" tab
   - Click the three dots on latest deployment → "Redeploy"
   - This ensures environment variable is picked up

## Update Backend CORS

After deployment, update your backend to allow requests from your Vercel domain:

In `backend/main.py`, update CORS origins:
```python
origins = [
    "http://localhost:3000",
    "https://your-app.vercel.app",  # Add your Vercel URL
]
```

## Important Notes

- **Database**: SQLite is fine for testing but use PostgreSQL for production
  - Render offers free PostgreSQL databases
  - Update DATABASE_URL in Render environment variables
- **Free Tier Limitations**:
  - Render free tier spins down after 15 min of inactivity (first request takes ~30s)
  - Vercel is always fast
- **Custom Domain**: You can add a custom domain in both platforms

## PostgreSQL Setup (Recommended for Production)

1. In Render Dashboard:
   - Click "New +" → "PostgreSQL"
   - Create database (free tier available)
   - Copy the "Internal Database URL"

2. Update Environment Variables:
   - Change `DATABASE_URL` to the PostgreSQL URL
   - Update `backend/requirements.txt` to include `psycopg2-binary`

3. Update database.py:
   ```python
   # For PostgreSQL, no changes needed - SQLModel handles it!
   ```

## Testing Your Deployment

1. Visit your Vercel URL
2. Try signing up and logging in
3. Create some tasks
4. If there are CORS errors, double-check the backend CORS settings
