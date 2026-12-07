# MAISON NOIR — Express + Supabase backend

## Requirements
- Node.js 20+
- A Supabase project
- The existing React/Vite frontend (currently configured for `http://localhost:3000`)

## 1. Install
Open a terminal in this `backend` folder:

```bash
npm install
```

## 2. Create Supabase project
1. Open https://supabase.com/dashboard and create a project.
2. Save the database password somewhere private.
3. Open Project Settings → API (or API Keys).
4. Copy the Project URL, publishable/anon key, and service_role/secret key.
5. Never put the service-role key in the React/Vite `.env` file or GitHub.

## 3. Create database tables
1. In Supabase, open SQL Editor → New query.
2. Paste the entire `supabase/schema.sql`.
3. Run it.
4. Confirm the tables appear in Table Editor.

## 4. Configure backend environment
Copy `.env.example` to `.env` and fill in:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SECRET_SERVICE_ROLE_KEY
PASSWORD_RESET_REDIRECT_URL=http://localhost:3000/reset-password
ACCESS_COOKIE=mn_access_token
REFRESH_COOKIE=mn_refresh_token
```

The `SUPABASE_SERVICE_ROLE_KEY` is a secret. Keep it only in this backend `.env`.

## 5. Supabase Auth settings
In Supabase Dashboard → Authentication → URL Configuration:
- Site URL: `http://localhost:3000`
- Add `http://localhost:3000/reset-password` to Redirect URLs.
On the frontend reset-password callback, read the access_token and refresh_token returned by Supabase in the recovery redirect fragment, POST them to `/auth/recovery-session`, then call `/auth/reset-password` with the new password. Do not log or persist those tokens in app storage.\n\nIn Authentication → Providers → Email:
- Enable Email provider.
- Keep email confirmation enabled for a real deployment. For local testing you may temporarily disable it, but turn it back on before production.
Configure SMTP before production so verification and recovery emails are reliably delivered.

## 6. Start backend
```bash
npm run dev
```
Health check:
`http://localhost:5000/api/health`

## 7. Make an admin
Register a normal account through the frontend/API first. Then in Supabase SQL Editor run this using that account's exact email:

```sql
update public.profiles
set role = 'admin'
where id = (
  select id from auth.users where email = 'YOUR_ACCOUNT_EMAIL'
);
```

Never allow public signup to choose its own role.

## API base
`http://localhost:5000/api`

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| POST | `/auth/logout` | Session |
| POST | `/auth/refresh` | Refresh cookie |
| GET | `/auth/me` | Session |
| POST | `/auth/forgot-password` | Public |
| POST | `/auth/recovery-session` | Recovery tokens from Supabase redirect |
| POST | `/auth/reset-password` | Recovery session |
| GET | `/products` | Public |
| GET | `/products/:id` | Public |
| POST | `/products` | Admin |
| PUT | `/products/:id` | Admin |
| PATCH | `/products/:id` | Admin |
| DELETE | `/products/:id` | Admin |
| GET | `/categories` | Public |
| POST/PUT/PATCH/DELETE | `/categories` | Admin |
| GET | `/profile` | Session |
| PATCH | `/profile` | Session |
| GET/POST | `/cart` | Session |
| PUT/PATCH/DELETE | `/cart/:itemId` | Session |
| GET/POST | `/wishlist` | Session |
| DELETE | `/wishlist/:productId` | Session |
| POST | `/orders` | Session |
| GET | `/orders/my-orders` | Session |
| GET | `/orders/:id` | Owner/Admin |
| PATCH | `/orders/:id/cancel` | Owner |
| GET | `/orders` | Admin |
| PATCH | `/orders/:id/status` | Admin |
| GET | `/reviews/product/:productId` | Public |
| POST | `/reviews/product/:productId` | Session |
| PUT/PATCH/DELETE | `/reviews/:reviewId` | Owner/Admin |
| GET | `/admin/dashboard` | Admin |
| GET | `/admin/customers` | Admin |

For every state-changing request from the browser, send:
`X-Requested-With: XMLHttpRequest`
and `credentials: "include"` / Axios `withCredentials: true`.

## RTK Query integration notes
Set the frontend base URL to `http://localhost:5000/api` and set:
`credentials: "include"` and header `X-Requested-With: XMLHttpRequest`.

The backend uses HttpOnly cookies. Do not read auth tokens from JavaScript or store them in localStorage. On app startup, call `GET /auth/me`. If an access cookie expires, call `POST /auth/refresh`, then retry the request.

## Important production checklist
- Deploy frontend and backend over HTTPS.
- Set `NODE_ENV=production`, exact `FRONTEND_URL`, and secure cookie settings.
- Configure Supabase SMTP and allowed redirect URLs.
- Add payment provider integration before accepting online payments.
- Add CSRF strategy appropriate to your production domain/subdomain deployment.
- Add automated tests, monitoring, backups, and audit logging.
- Review database RLS policies and test authorization before launch.

This is a strong assignment/starter backend, not a payment-certified or audited production system. The current checkout supports cash-on-delivery/manual orders only; it does not charge cards.
