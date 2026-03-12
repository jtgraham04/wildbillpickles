# PostHog Analytics Setup

PostHog has been integrated into your application for detailed analytics tracking.

## Environment Variables

Add the following to your `.env` file:

```env
# PostHog Configuration
VITE_POSTHOG_KEY=your_posthog_project_api_key_here
VITE_POSTHOG_HOST=https://us.i.posthog.com
```

### Getting Your PostHog API Key

1. Sign up for a free account at [PostHog](https://posthog.com)
2. Create a new project
3. Go to **Project Settings** → **Project API Key**
4. Copy your **Project API Key** (starts with `phc_`)
5. Add it to your `.env` file as `VITE_POSTHOG_KEY`

### PostHog Host

- **US**: `https://us.i.posthog.com` (default)
- **EU**: `https://eu.i.posthog.com` (if using EU instance)

## What's Being Tracked

The following events are automatically tracked:

### 1. **Page Views**
- Automatically tracked on every page load
- Includes page URL and referrer information

### 2. **Contact Form Submissions**
- Event: `contact_form_submitted`
- Properties:
  - `project_type`: Type of project (Website, SEO, etc.)
  - `heard_from`: How they heard about you

### 3. **Checkout Initiation**
- Event: `checkout_initiated`
- Properties:
  - `tier_name`: Pricing tier selected (Standard, Pro, Ultra, etc.)
  - `billing_period`: Monthly or yearly
  - `price`: Price of the selected plan
  - `product_id`: Stripe product ID

### 4. **Checkout Errors**
- Event: `checkout_error`
- Properties:
  - `tier_name`: Pricing tier that failed
  - `billing_period`: Monthly or yearly
  - `error_message`: Error details

## Custom Event Tracking

You can track custom events anywhere in your app:

```javascript
import posthog from '../lib/posthog';

// Track a custom event
if (posthog) {
  posthog.capture('custom_event_name', {
    property1: 'value1',
    property2: 'value2',
  });
}
```

## Viewing Analytics

1. Log in to your [PostHog dashboard](https://app.posthog.com)
2. Navigate to **Insights** to see event analytics
3. Use **Session Recordings** to watch user sessions
4. Set up **Funnels** to track conversion paths
5. Create **Dashboards** for key metrics

## Features Available

- ✅ **Event Tracking**: Custom events with properties
- ✅ **Pageview Tracking**: Automatic page navigation tracking
- ✅ **Session Recordings**: Watch user sessions (requires PostHog Cloud or self-hosted)
- ✅ **Feature Flags**: A/B testing and feature rollouts
- ✅ **Funnels**: Track user conversion paths
- ✅ **Cohorts**: Group users by behavior
- ✅ **Dashboards**: Create custom analytics dashboards

## Privacy & GDPR

PostHog is GDPR compliant and can be configured to:
- Anonymize IP addresses
- Respect Do Not Track headers
- Auto-delete user data after a set period

Configure these settings in your PostHog project settings.

## Troubleshooting

### PostHog not tracking events

1. **Check environment variables**: Ensure `VITE_POSTHOG_KEY` is set in your `.env` file
2. **Check browser console**: Look for PostHog initialization messages
3. **Verify API key**: Make sure your PostHog API key is correct
4. **Check network tab**: Ensure requests to PostHog are being made

### Events not showing in dashboard

- Events may take a few seconds to appear
- Check that you're looking at the correct project
- Verify the event names match exactly (case-sensitive)

## Production Deployment

For Vercel deployment, add the environment variables in:
1. Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST`
3. Redeploy your application

















