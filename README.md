# Recruiter Portfolio Platform

A full-stack recruiter-focused personal portfolio platform with:

- `frontend/`: Next.js + TypeScript + Tailwind CSS + Framer Motion + shadcn-style UI
- `backend/`: FastAPI API for recruiter interactions and admin management
- `supabase/`: PostgreSQL schema and seed data for Supabase
- `.github/workflows/`: CI pipeline for frontend and backend

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for free hosting setup on Vercel, Render, and Supabase.
See [`API_ENDPOINTS.md`](./API_ENDPOINTS.md) for the backend contract.

## Secure admin password setup

Generate a bcrypt hash for the admin password:

```bash
cd backend
python scripts/generate_admin_password_hash.py
```

Copy the printed hash into your backend `.env` file as `ADMIN_PASSWORD_HASH`.
