# DCP AI Survey

Anonymous AI proficiency survey for DecentraPlanet workshops, with live results dashboard.

## Stack
- **Next.js 15** (App Router)
- **Upstash Redis** (serverless KV — free tier)
- **Vercel** (deploy in 2 minutes)

---

## Deploy in 3 steps

### 1. Create Upstash Redis database
1. Go to https://console.upstash.com
2. Create a new **Redis** database (free tier is enough)
3. Copy `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` from the REST API tab

### 2. Push to GitHub
```bash
git init
git add .
git commit -m "init"
gh repo create dcp-ai-survey --public --push
```

### 3. Deploy to Vercel
1. Go to vercel.com/new → Import your repo
2. Add env vars: UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
3. Deploy

Share the URL with your team. Results are live at /results.

## Routes
- `/`         → Survey form
- `/results`  → Live results dashboard
- `/api/submit`  → POST — saves a response
- `/api/results` → GET — aggregated results
