# Deployment Guide

## 1. Create services

1. Create a Supabase project.
2. Create a Vercel project and connect the `frontend` directory.
3. Create a Render Web Service and connect the `backend` directory.

## 2. Configure Supabase

1. Open the Supabase SQL editor.
2. Run [`supabase/schema.sql`](./supabase/schema.sql).
3. Copy:
   - `Project URL`
   - `anon key`
   - `service_role key`

## 3. Frontend environment variables on Vercel

Add:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Recommended values:

- `NEXT_PUBLIC_SITE_URL=https://your-portfolio.vercel.app`
- `NEXT_PUBLIC_API_BASE_URL=https://your-backend.onrender.com`

## 4. Backend environment variables on Render

Add:

- `APP_NAME=Recruiter Portfolio API`
- `ENVIRONMENT=production`
- `FRONTEND_URL=https://your-portfolio.vercel.app`
- `SUPABASE_URL=...`
- `SUPABASE_KEY=...`
- `SUPABASE_JWT_SECRET=change-this`
- `ADMIN_EMAIL=admin@example.com`
- `ADMIN_PASSWORD_HASH=$2b$12$replace-with-generated-bcrypt-hash`

## 5. Render settings

- Runtime: `Python 3`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

## 6. Vercel settings

- Root Directory: `frontend`
- Framework Preset: `Next.js`
- Install Command: `npm install`
- Build Command: `npm run build`

## 7. Automatic deployment pipeline

Free deployment can be fully automatic in two ways:

1. Preferred: connect GitHub directly to Vercel and Render so every push to `main` deploys automatically.
2. Optional: use the included GitHub Action with deploy hooks.

For deploy hooks, add these GitHub repository secrets:

- `VERCEL_DEPLOY_HOOK_URL`
- `RENDER_DEPLOY_HOOK_URL`

## 8. Custom domain and SEO

1. Add your custom domain in Vercel.
2. Update `NEXT_PUBLIC_SITE_URL`.
3. Re-deploy frontend.
