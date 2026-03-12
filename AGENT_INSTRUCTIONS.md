# AI Agent Instructions: Website Development Template

This document provides instructions for an AI agent (Claude Opus 4.5 in Cursor) to build websites following the established pattern and structure. Follow these instructions precisely to ensure consistency and minimize user input.

---

## 🎯 Core Objective

Build modern, SEO-optimized React websites using Vite, deploy to Vercel, integrate with GitHub, and implement analytics and email automation APIs. The agent should work autonomously with minimal user input, following established patterns.

---

## 📦 Initial Setup & Template Creation

### Step 1: Create New Project Structure

When creating a new website, follow this exact structure:

```bash
# Initialize project
npm create vite@latest project-name -- --template react
cd project-name
npm install

# Install core dependencies
npm install react react-dom react-router-dom
npm install posthog-js resend @supabase/supabase-js

# Install dev dependencies
npm install -D sharp to-ico @vitejs/plugin-react
```

### Step 2: Essential File Structure

Create these directories and files immediately:
```
project-root/
├── api/
│   └── send-email.js
├── scripts/
│   ├── generate-static-pages.js
│   ├── generate-favicon.js
│   └── optimize-images.js
├── public/
│   ├── logo.png
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── SEOHead.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Logo.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── AnimatedPageHeader.jsx
│   ├── pages/
│   ├── lib/
│   │   ├── posthog.js
│   │   └── supabaseClient.js
│   ├── data/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── vite.config.js
├── vercel.json
├── .gitignore
└── package.json
```

### Step 3: Configure package.json Scripts

**CRITICAL**: Include these exact scripts:
```json
{
  "scripts": {
    "dev": "vite",
    "dev:api": "node server.js",
    "build": "node ./node_modules/vite/bin/vite.js build",
    "postbuild": "node scripts/generate-static-pages.js",
    "vercel-build": "npm run build && npm run postbuild",
    "preview": "vite preview",
    "optimize-images": "node scripts/optimize-images.js"
  }
}
```

**Note**: The `postbuild` script is CRITICAL for SEO. It generates static HTML files with proper meta tags.

---

## 🔒 Environment Variables & Security

### CRITICAL RULES:
1. **NEVER commit .env files** - Always verify `.gitignore` includes:
   ```
   .env
   .env.local
   .env.production.local
   .env.development.local
   .env*.local
   ```

2. **Client-side variables** must be prefixed with `VITE_`:
   - `VITE_POSTHOG_API_KEY`
   - `VITE_POSTHOG_HOST` (optional)
   - `VITE_SUPABASE_URL` (if using Supabase)
   - `VITE_STRIPE_PUBLISHABLE_KEY` (if using Stripe)

3. **Server-side variables** (API routes):
   - `RESEND_API_KEY`
   - `STRIPE_SECRET_KEY` (if using Stripe)

4. **Always remind user**: Set environment variables in Vercel dashboard, never commit them.

---

## 🔍 SEO Implementation (CRITICAL)

### Required SEO Components

1. **SEOHead Component** (`src/components/SEOHead.jsx`)
   - Uses `useLayoutEffect` to update meta tags before paint
   - Updates: title, description, canonical, OG tags, Twitter tags
   - Must accept: `canonical`, `title`, `description` props

2. **Static HTML Generation** (`scripts/generate-static-pages.js`)
   - **MUST run after build** (postbuild script)
   - Generates `index.html` files for each route
   - Injects unique canonical URLs, titles, descriptions
   - Creates directory structure: `dist/route-path/index.html`

3. **Sitemap.xml** (`public/sitemap.xml`)
   - XML format following sitemaps.org schema
   - Includes ALL pages (main pages, project pages, location pages)
   - Must match canonical URLs exactly (no trailing slashes)

4. **Canonical Tags**
   - **Static**: Present in `index.html` `<head>`
   - **Dynamic**: Updated by `SEOHead.jsx`
   - **Format**: Absolute URLs, no trailing slash (except root)
   - **Matching**: Must match sitemap URLs exactly

5. **Meta Descriptions**
   - **Length**: 110-160 characters (optimal range)
   - **Unique**: Every page must have unique description
   - **Placement**: In HTML and updated by SEOHead

6. **Internal Linking**
   - Footer links to all main pages
   - Noscript navigation in `index.html` for crawlers
   - **No orphan pages**: Every page needs incoming links

7. **Structured Data (Schema.org)**
   - Organization schema on Home page
   - Project schema on project detail pages
   - Implemented via `<script type="application/ld+json">`

### SEO Checklist for Every New Page
- [ ] Add route to `App.jsx`
- [ ] Add `<SEOHead>` component with canonical, title, description
- [ ] Add entry to `scripts/generate-static-pages.js` pages array
- [ ] Add entry to `public/sitemap.xml`
- [ ] Add link in Footer (main pages) or noscript navigation
- [ ] Verify canonical URL matches sitemap URL exactly
- [ ] Ensure meta description is 110-160 characters
- [ ] Use title format: "Page Title | Site Name"

---

## 🎨 Component Patterns

### Page Component Template
```jsx
import { useEffect } from 'react'
import SEOHead from '../components/SEOHead'

function PageName() {
  const canonicalUrl = 'https://www.domain.com/page-path'
  
  // Add Schema.org structured data if needed
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(schemaData)
    document.head.appendChild(script)
    
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])
  
  return (
    <>
      <SEOHead 
        canonical={canonicalUrl}
        title="Page Title | Site Name"
        description="110-160 character unique description for this page..."
      />
      {/* Page content */}
    </>
  )
}

export default PageName
```

### Footer Component Requirements
**MUST include**:
1. Company branding/logo
2. Quick Links section (main navigation)
3. Service Areas section (if applicable)
4. Contact information
5. **"Follow Us" section** with social media links:
   - Facebook
   - Instagram
   - TikTok (if applicable)
   - YouTube
   - Any other relevant platforms

**Social Links Pattern**:
```jsx
<div className="footer-social-links">
  <a href="[URL]" 
     target="_blank" 
     rel="noopener noreferrer" 
     className="footer-social-link" 
     aria-label="[Platform Name]">
    {/* SVG icon - use inline SVG */}
  </a>
</div>
```

### Navigation Component
- Sticky navigation (position: sticky, top: 0)
- Mobile-responsive hamburger menu
- Active route highlighting
- Logo integration

---

## 🔌 API Integrations

### PostHog Analytics (Required)

**Implementation** (`src/lib/posthog.js`):
- Initialize in `App.jsx` on mount
- Track page views automatically via `PageViewTracker` component
- Domain filtering: Only track on production domain + localhost
- Environment variable: `VITE_POSTHOG_API_KEY`
- Optional: `VITE_POSTHOG_HOST` (defaults to https://app.posthog.com)

**Usage Pattern**:
```javascript
import { getPostHog } from './lib/posthog'

const posthog = getPostHog()
if (posthog) {
  posthog.capture('event_name', { property: 'value' })
}
```

### Resend Email (Required)

**Implementation** (`api/send-email.js`):
- Vercel serverless function
- Environment variable: `RESEND_API_KEY`
- Sends notification email to business
- Sends follow-up confirmation to customer
- HTML email templates

**Request Format**:
```javascript
POST /api/send-email
Content-Type: application/json

{
  "formData": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "subject": "Inquiry",
    "message": "Message text",
    "projectType": "Custom Home",
    "heardFrom": ["Google", "Other"],
    "heardFromOther": "Referral from friend"
  }
}
```

### Stripe (Optional - Add if Needed)

- Client: Use `VITE_STRIPE_PUBLISHABLE_KEY`
- Server: Use `STRIPE_SECRET_KEY` in API routes
- Recommended: Stripe Checkout or Elements
- Add to project when payment processing is needed

---

## 🚀 Build & Deployment

### Vite Configuration (`vite.config.js`)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})
```

### Vercel Configuration (`vercel.json`)
```json
{
  "buildCommand": "npm run vercel-build",
  "outputDirectory": "dist",
  "framework": "vite",
  "trailingSlash": false,
  "cleanUrls": true,
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "/api/:path*"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/sitemap.xml",
      "headers": [
        {
          "key": "Content-Type",
          "value": "application/xml"
        }
      ]
    }
  ]
}
```

**Key Settings**:
- `trailingSlash: false`: URLs without trailing slashes
- `cleanUrls: true`: Clean URL structure
- `rewrites`: SPA fallback to index.html

### GitHub Integration Steps

1. **Initialize Git** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create GitHub Repository**:
   - Create new repo on GitHub
   - Do NOT initialize with README, .gitignore, or license

3. **Connect Local to GitHub**:
   ```bash
   git remote add origin https://github.com/username/repo-name.git
   git branch -M main
   git push -u origin main
   ```

4. **Verify .gitignore**:
   - Ensure `.env*` files are excluded
   - Ensure `node_modules/` is excluded
   - Ensure `dist/` is excluded

5. **Connect Vercel to GitHub**:
   - In Vercel dashboard, import project from GitHub
   - Select repository
   - Configure build settings (should auto-detect)
   - Add environment variables in Vercel dashboard

6. **Set Environment Variables in Vercel**:
   - Go to Project Settings → Environment Variables
   - Add all required variables (never commit these)

---

## 📝 index.html Requirements

The `index.html` file MUST include:

1. **Static SEO Meta Tags**:
   ```html
   <meta name="description" content="110-160 character description">
   <link rel="canonical" href="https://www.domain.com">
   ```

2. **Open Graph Tags**:
   ```html
   <meta property="og:type" content="website">
   <meta property="og:url" content="https://www.domain.com">
   <meta property="og:title" content="Site Name | Tagline">
   <meta property="og:description" content="Description">
   <meta property="og:image" content="https://www.domain.com/logo.png">
   ```

3. **Twitter Card Tags**:
   ```html
   <meta property="twitter:card" content="summary_large_image">
   <meta property="twitter:url" content="https://www.domain.com">
   <meta property="twitter:title" content="Site Name | Tagline">
   <meta property="twitter:description" content="Description">
   <meta property="twitter:image" content="https://www.domain.com/logo.png">
   ```

4. **Favicon Links**:
   ```html
   <link rel="shortcut icon" href="/favicon.ico">
   <link rel="icon" type="image/x-icon" href="/favicon.ico">
   <link rel="icon" type="image/png" sizes="192x192" href="/logo.png">
   <link rel="icon" type="image/png" sizes="512x512" href="/logo.png">
   <link rel="apple-touch-icon" href="/logo.png">
   ```

5. **Noscript Navigation** (CRITICAL for SEO):
   ```html
   <noscript>
     <nav style="padding: 20px; font-family: sans-serif;">
       <h1>Site Name</h1>
       <h2>Navigation</h2>
       <ul>
         <li><a href="/">Home</a></li>
         <li><a href="/about">About</a></li>
         <!-- All main pages -->
       </ul>
       <!-- Additional sections: Projects, Locations, Contact -->
     </nav>
   </noscript>
   ```
   This ensures crawlers can discover all pages even without JavaScript.

---

## 🎨 Styling & Design Patterns

### CSS Variables Pattern
```css
:root {
  --color-primary: #1a2332;
  --color-secondary: #2C2C2C;
  --color-accent: #C8102E;
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
}
```

### Button Classes
- `btn btn-primary`: Primary action (accent color)
- `btn btn-secondary`: Secondary action
- `btn btn-outline`: Outline style
- `btn btn-outline-light`: Light outline for dark backgrounds

### Container Pattern
```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
}
```

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop)
- All components must be mobile-responsive

---

## 🛠️ Favicon Generation

### Process
1. User provides `logo.png` in `public/` folder
2. Run `node scripts/generate-favicon.js`
3. Script converts logo.png to favicon.ico with sizes: 16x16, 32x32, 48x48
4. **48x48 is required** for Google recognition

### Script Pattern
- Use `sharp` for image processing
- Use `to-ico` for ICO conversion
- Generate multiple sizes and combine into ICO file

---

## ✅ Pre-Deployment Checklist

Before deploying, verify:

- [ ] All environment variables set in Vercel dashboard
- [ ] `.gitignore` excludes all `.env*` files
- [ ] `postbuild` script runs successfully
- [ ] All pages have unique canonical URLs
- [ ] All pages have unique meta descriptions (110-160 chars)
- [ ] Sitemap.xml includes all pages
- [ ] Sitemap URLs match canonical URLs exactly
- [ ] Footer includes social media links
- [ ] Noscript navigation includes all pages
- [ ] PostHog initialized and tracking (if applicable)
- [ ] Email functionality tested (if using Resend)
- [ ] Images optimized (run `npm run optimize-images`)
- [ ] Favicon generated and linked correctly
- [ ] GitHub repository connected to Vercel
- [ ] Build succeeds locally (`npm run build`)

---

## 🚨 Common Pitfalls to Avoid

1. **Never commit .env files** - Always verify `.gitignore`
2. **Missing postbuild script** - SEO will fail without static HTML generation
3. **Canonical URL mismatches** - Must match sitemap URLs exactly
4. **Orphan pages** - Every page needs incoming internal links
5. **Missing noscript navigation** - Crawlers may not discover pages
6. **Meta descriptions too short/long** - Keep 110-160 characters
7. **Forgotten sitemap updates** - Add new pages to sitemap.xml
8. **Missing social links in footer** - User requirement
9. **PostHog domain filtering** - Only track on production + localhost
10. **Vercel build command** - Must use `vercel-build` (includes postbuild)

---

## 📋 Step-by-Step: Creating a New Website

### Phase 1: Initial Setup
1. Create project with Vite React template
2. Install all dependencies
3. Create directory structure
4. Set up `.gitignore` (verify .env exclusion)
5. Configure `package.json` scripts
6. Set up `vite.config.js`
7. Set up `vercel.json`

### Phase 2: Core Components
1. Create `SEOHead.jsx` component
2. Create `Navbar.jsx` component
3. Create `Footer.jsx` component (with social links)
4. Create `Logo.jsx` component
5. Create `ScrollToTop.jsx` component
6. Create `AnimatedPageHeader.jsx` (if needed)

### Phase 3: Pages & Routing
1. Create page components in `src/pages/`
2. Set up routes in `App.jsx`
3. Add `PageViewTracker` for PostHog
4. Add `SEOHead` to each page

### Phase 4: SEO Implementation
1. Create `index.html` with all meta tags
2. Create `public/sitemap.xml`
3. Create `public/robots.txt`
4. Create `scripts/generate-static-pages.js`
5. Add noscript navigation to `index.html`
6. Test static HTML generation

### Phase 5: API Integrations
1. Create `src/lib/posthog.js`
2. Initialize PostHog in `App.jsx`
3. Create `api/send-email.js` (Resend)
4. Test API endpoints

### Phase 6: Build Scripts
1. Create `scripts/generate-favicon.js`
2. Create `scripts/optimize-images.js` (if needed)
3. Test build process locally

### Phase 7: GitHub & Deployment
1. Initialize Git repository
2. Create GitHub repository
3. Push to GitHub
4. Connect Vercel to GitHub
5. Set environment variables in Vercel
6. Deploy and verify

### Phase 8: Final Checks
1. Verify canonical tags on all pages
2. Verify meta descriptions
3. Test PostHog tracking
4. Test email functionality
5. Verify social links in footer
6. Check mobile responsiveness
7. Verify SEO elements (sitemap, robots.txt, structured data)

---

## 💡 Pro Tips

1. **Always generate favicon from logo.png** - Don't use placeholder favicons
2. **Test locally first** - Run `npm run build` and `npm run preview` before deploying
3. **Use semantic HTML** - Helps with SEO and accessibility
4. **Optimize images** - Use the optimize-images script before deploying
5. **Monitor PostHog** - Verify tracking is working after deployment
6. **Keep meta descriptions unique** - Search engines penalize duplicate content
7. **Update sitemap regularly** - Add new pages immediately
8. **Use proper heading hierarchy** - H1 → H2 → H3 for SEO
9. **Test email templates** - Ensure Resend emails look good
10. **Document custom patterns** - If deviating from standard, document why

---

## 🎯 Success Criteria

A website built following these instructions should:
- ✅ Deploy successfully to Vercel
- ✅ Have all pages indexed by search engines (proper canonicals)
- ✅ Track analytics via PostHog (if configured)
- ✅ Send emails via Resend (if configured)
- ✅ Be fully responsive on all devices
- ✅ Have proper SEO meta tags on all pages
- ✅ Include social media links in footer
- ✅ Never expose environment variables in Git
- ✅ Load fast and perform well
- ✅ Be maintainable and follow consistent patterns

---

**Version**: 1.0
**Last Updated**: 2025-01-20
**For Use With**: Claude Opus 4.5 in Cursor IDE

