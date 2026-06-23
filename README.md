# Dyt. Tuğçe Hatice Özer

Bilingual dietitian website with Express API for Google Reviews.

## Development

```bash
npm install
cp .env.example .env   # add Google API credentials
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3001/api/google-reviews (proxied via Vite in dev)

## Production (Railway)

1. Connect the repo to [Railway](https://railway.app)
2. Set environment variables in Railway dashboard:
   - `GOOGLE_PLACES_API_KEY`
   - `GOOGLE_PLACE_ID`
   - `NODE_ENV=production`
3. Railway runs `npm run build` then `npm start`
4. Point `www.dyttugcehaticeozer.com` to the Railway service

### Endpoints

| URL | Description |
|-----|-------------|
| `GET /api/health` | Health check |
| `GET /api/google-reviews` | Google Places reviews |
| `/*` | React SPA (production only) |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Vite + Express concurrently |
| `npm run build` | Build frontend to `dist/` |
| `npm start` | Production Express server (API + static) |
