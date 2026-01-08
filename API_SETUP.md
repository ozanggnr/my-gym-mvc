# MyProGym - API Key Setup

To use the ExerciseDB API, you need to get a free RapidAPI key:

## Steps:

1. **Sign up for RapidAPI** (Free):
   - Go to: https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb
   - Click "Sign Up" (it's completely free)
   - Subscribe to the FREE plan (0$/month, 100 requests/day)

2. **Get your API Key**:
   - After subscribing, you'll see your API key in the "Code Snippets" section
   - Look for: `'X-RapidAPI-Key': 'f4c78bfc47mshbfbc49945514840p1ff4efjsn72147bd42a91'`

3. **Add to your project**:
   - Create a `.env` file in the project root (copy from `.env.example`)
   - Add: `VITE_RAPIDAPI_KEY=your_actual_key_here`
   - Restart the dev server (`npm run dev`)

## Note:
The app will still load without the API key, but exercise data won't fetch. Once you add the key and restart, all features will work!

## Free Tier Limits:
- 100 requests per day
- Access to 1300+ exercises
- Filter by body part, target muscle, equipment
