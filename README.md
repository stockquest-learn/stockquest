# StockQuest — deployment guide

This is your gamified stock-investing app, now wired up with proper per-person
logins (magic link email, no passwords) and an admin dashboard to control who
can access it.

## What's already done
- ✅ Full StockQuest game (18 units, 3 difficulty modes, save slots, missions) — unchanged
- ✅ Magic-link login via Supabase Auth
- ✅ Admin dashboard at `/admin` — add/remove people's access
- ✅ Everyone's save data (portfolios, XP, badges) stored per-account in Supabase,
     not in browser storage — so it follows you across devices

## One-time setup (you do this)

### 1. Supabase — the database
1. Go to your Supabase project → **SQL Editor** → New query
2. Paste the entire contents of `supabase/migration.sql` → Run
3. Go to **Authentication → Providers** → make sure **Email** is enabled,
   and turn OFF "Confirm email" (magic link handles verification itself)
4. Go to **Authentication → URL Configuration**:
   - Site URL: `https://YOUR-APP-NAME.vercel.app` (you'll get this exact URL after step 3 below — come back and set this once you know it)
   - Redirect URLs: add `https://YOUR-APP-NAME.vercel.app/auth/callback`
5. Go to **Authentication → Emails → SMTP Settings** → enable **Custom SMTP**, and enter:
   - Host: `smtp.gmail.com`
   - Port: `465`
   - Username: `stockquest.learn@gmail.com`
   - Password: *the 16-character Gmail App Password you generated*
   - Sender email: `stockquest.learn@gmail.com`
   - Sender name: `StockQuest`
6. Go to **Project Settings → API** and copy these three values (you'll need them in step 3):
   - Project URL
   - `anon` `public` key
   - `service_role` key (keep this one secret — never put it in client-side code)

### 2. Push this code to GitHub
From this folder:
```bash
git init
git add .
git commit -m "StockQuest with auth and admin panel"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/stockquest.git
git push -u origin main
```
(Create the empty `stockquest` repo on GitHub first, without a README, then run the above.)

### 3. Deploy on Vercel
1. Go to vercel.com → **Add New → Project** → import your `stockquest` GitHub repo
2. Before clicking Deploy, add these **Environment Variables**:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | the Project URL from Supabase step 1.6 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the `anon public` key |
   | `SUPABASE_SERVICE_ROLE_KEY` | the `service_role` key |
   | `ADMIN_EMAIL` | your own email — this becomes admin automatically on first login |

3. Click **Deploy**
4. Once deployed, copy your live URL (e.g. `stockquest-yourname.vercel.app`)
5. Go back to Supabase → **Authentication → URL Configuration** and paste that
   real URL into Site URL + Redirect URLs (replacing the placeholder from step 1.4)

### 4. Try it
1. Open your Vercel URL → enter **your own email** (the one you set as `ADMIN_EMAIL`) → check your inbox → click the link
2. You're in, and automatically an admin
3. Go to `/admin` → add your friends' emails one by one
4. Send them the link — they log in with their own email, get their own save data, and cannot see yours

## Adding/removing people later
Just visit `/admin` any time you're logged in as the admin. No redeploying needed.

## If something breaks
- **Magic link email never arrives**: double check the Gmail App Password was pasted correctly into Supabase's SMTP settings, and that 2-Step Verification is on for that Gmail account
- **"That email doesn't have access yet"**: they haven't been added via `/admin` yet
- **Login link opens but bounces back to /login**: the Supabase Site URL / Redirect URL doesn't match your real Vercel URL — recheck step 3.5
