# Vercel Deployment Guide

## Setup Instructions

### 1. Environment Variables

Add these environment variables in your Vercel project settings (Settings → Environment Variables):

**Required:**
- `STRIPE_SECRET_KEY` - Your Stripe secret key (starts with `sk_test_` for test mode or `sk_live_` for production)

**Optional (for contact form):**
- `VITE_EMAILJS_PUBLIC_KEY` - Your EmailJS public key
- `VITE_AIRTABLE_API_KEY` - Your Airtable API key

**Optional (for analytics):**
- `VITE_POSTHOG_KEY` - Your PostHog project API key (starts with `phc_`)
- `VITE_POSTHOG_HOST` - PostHog host URL (default: `https://us.i.posthog.com`)

### 2. How It Works

- **Frontend**: Built with Vite and deployed as static files
- **API Routes**: Serverless functions in the `api/` directory
  - `/api/create-checkout-session` - Handles Stripe checkout
- **Contact Form**: Uses EmailJS directly from the frontend (no server needed)

### 3. Local Development

For local development, you still need to run the Express server:

```bash
# Set environment variables
$env:STRIPE_SECRET_KEY="sk_test_..."

# Run the server
npm run server

# In another terminal, run the frontend
npm run dev
```

The Vite proxy (configured in `vite.config.js`) will forward `/api/*` requests to `http://localhost:3001`.

### 4. Production Deployment

When deployed to Vercel:
- The frontend is built and served as static files
- API routes in `api/` automatically become serverless functions
- No separate server process needed

### 5. Testing After Deployment

1. Visit your Vercel deployment URL
2. Try clicking a "Get started" or "Buy now" button on a pricing tier
3. You should be redirected to Stripe Checkout
4. After payment, you'll be redirected back to your site

### Troubleshooting

**Checkout returning 500 error:**

1. **Check Environment Variables:**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Verify `STRIPE_SECRET_KEY` is set (should start with `sk_test_` or `sk_live_`)
   - Make sure it's set for **Production** environment (or all environments)
   - After adding/updating, **redeploy** your project

2. **Check Function Logs:**
   - Go to Vercel Dashboard → Your Project → Deployments
   - Click on your latest deployment
   - Go to the "Functions" tab
   - Click on `/api/create-checkout-session`
   - Check the logs for error messages
   - Common errors:
     - `STRIPE_SECRET_KEY is not set` → Environment variable not configured
     - `No module named 'stripe'` → Dependencies not installed (shouldn't happen)
     - `Invalid API Key` → Wrong Stripe key format

3. **Verify Stripe Key Format:**
   - Test keys start with `sk_test_`
   - Live keys start with `sk_live_`
   - Make sure there are no extra spaces or quotes

4. **Test the Function:**
   - In Vercel dashboard, you can test the function directly
   - Or use curl:
     ```bash
     curl -X POST https://your-domain.vercel.app/api/create-checkout-session \
       -H "Content-Type: application/json" \
       -d '{"productId":"prod_TawS61LVRVtwtd","tierName":"Website Standard","billingPeriod":"monthly"}'
     ```

**Contact form not working:**
- Verify `VITE_EMAILJS_PUBLIC_KEY` is set in Vercel
- Check browser console for errors
- Verify EmailJS service and template IDs are correct

**After fixing environment variables:**
- Always **redeploy** after changing environment variables
- Vercel doesn't automatically update running functions with new env vars

