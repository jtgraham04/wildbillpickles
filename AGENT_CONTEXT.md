# Agent Context: Website Development Template

This document provides comprehensive context about the website development structure, patterns, and conventions used in this codebase. Use this as a reference when building new websites following the same pattern.

## 📋 Table of Contents
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Key Patterns & Conventions](#key-patterns--conventions)
- [SEO Implementation](#seo-implementation)
- [API Integrations](#api-integrations)
- [Build & Deployment](#build--deployment)
- [File Patterns](#file-patterns)

---

## Technology Stack

### Core Technologies
- **Frontend Framework**: React 18.2.0 (Client-Side Rendering)
- **Build Tool**: Vite 5.0.0
- **Routing**: React Router DOM 6.20.0
- **Runtime**: Node.js (ES Modules)
- **Hosting**: Vercel
- **Version Control**: GitHub (with strict .env file exclusion)

### Key Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "posthog-js": "^1.299.0",      // Analytics
  "resend": "^3.5.0",            // Email automation
  "@supabase/supabase-js": "^2.45.2",  // Optional: Database/Backend
  "sharp": "^0.34.5"             // Image processing (dev dependency)
}
```

---

## Project Structure

```
project-root/
├── api/                          # Serverless API routes (Vercel functions)
│   └── send-email.js            # Resend email handler
├── dist/                         # Build output (gitignored)
├── public/                       # Static assets
│   ├── logo.png                 # Logo file (255x259)
│   ├── favicon.ico              # Favicon (16x16, 32x32, 48x48)
│   ├── robots.txt               # Crawler instructions
│   ├── sitemap.xml              # XML sitemap for SEO
│   └── [image-folders]/         # Image assets organized by folder
├── scripts/                      # Build/utility scripts
│   ├── generate-static-pages.js # Post-build SEO page generation
│   ├── generate-favicon.js      # Favicon generation from logo.png
│   └── optimize-images.js       # Image optimization script
├── src/
│   ├── App.jsx                  # Main router & app structure
│   ├── main.jsx                 # React entry point
│   ├── styles.css               # Global styles (CSS variables, utilities)
│   ├── components/              # Reusable components
│   │   ├── SEOHead.jsx         # Dynamic SEO meta tags component
│   │   ├── Navbar.jsx          # Navigation component
│   │   ├── Footer.jsx          # Footer with social links
│   │   ├── Logo.jsx            # Logo component
│   │   ├── ScrollToTop.jsx     # Scroll restoration
│   │   └── AnimatedPageHeader.jsx
│   ├── pages/                   # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   ├── Contact.jsx
│   │   ├── ProjectDetail.jsx
│   │   └── locations/          # Location-specific pages
│   ├── lib/                     # Library/utility modules
│   │   ├── posthog.js          # PostHog analytics initialization
│   │   └── supabaseClient.js   # Supabase client (if used)
│   ├── data/                    # Static data files
│   │   └── projects.js         # Project data
│   └── utils/                   # Utility functions
├── index.html                   # Root HTML template
├── vite.config.js               # Vite configuration
├── vercel.json                  # Vercel deployment config
├── package.json                 # Dependencies & scripts
└── .gitignore                   # Git exclusions (MUST include .env files)
```

---

## Key Patterns & Conventions

### 1. Routing Structure (`src/App.jsx`)
- Uses React Router's `BrowserRouter` with `<Routes>` and `<Route>`
- All routes are defined in `App.jsx`
- Includes `PageViewTracker` component for PostHog analytics
- `ScrollToTop` component ensures proper scroll position on route changes

**Route Pattern**:
```jsx
<Route path="/route-path" element={<ComponentName />} />
```

### 2. SEO Implementation (`src/components/SEOHead.jsx`)
- **Dynamic Meta Tags**: Uses `useLayoutEffect` to update meta tags before paint
- **Canonical URLs**: Automatically constructs from pathname or accepts custom canonical
- **Meta Tags Updated**:
  - Title (`<title>`)
  - Description (`<meta name="description">`)
  - Canonical (`<link rel="canonical">`)
  - Open Graph (og:url, og:title, og:description)
  - Twitter Card (twitter:url, twitter:title, twitter:description)

**Usage**:
```jsx
<SEOHead 
  canonical="https://www.domain.com/page"
  title="Page Title | Site Name"
  description="Page description 110-160 characters"
/>
```

### 3. Static HTML Generation (`scripts/generate-static-pages.js`)
- **Post-Build Script**: Runs after Vite build (`postbuild` script)
- **Purpose**: Generates static HTML files for each route with unique SEO metadata
- **Critical for SEO**: Ensures crawlers see proper canonical tags, titles, and descriptions
- **How It Works**:
  1. Reads `dist/index.html` (base template)
  2. For each route in the `pages` array, generates an `index.html` in the route's folder
  3. Replaces canonical, title, description, OG, and Twitter meta tags
  4. Creates directory structure: `dist/route-path/index.html`

**Page Configuration**:
```javascript
{
  path: '/about',
  canonical: 'https://www.domain.com/about',
  title: 'About Us | Site Name',
  description: 'Description here (110-160 characters)...',
}
```

### 4. Favicon Generation (`scripts/generate-favicon.js`)
- Converts `public/logo.png` to `public/favicon.ico`
- Generates multiple sizes: 16x16, 32x32, 48x48
- Uses `sharp` for image processing and `to-ico` for ICO conversion
- **48x48 is required** for Google recognition

### 5. Footer Structure (`src/components/Footer.jsx`)
- **Must Include**:
  - Company branding/logo
  - Quick Links section (main navigation)
  - Service Areas section (location pages)
  - Contact information
  - **"Follow Us" section** with social media links:
    - Facebook
    - Instagram
    - TikTok (if applicable)
    - YouTube
    - Any other relevant platforms

**Social Links Pattern**:
```jsx
<div className="footer-social-links">
  <a href="[URL]" target="_blank" rel="noopener noreferrer" 
     className="footer-social-link" aria-label="[Platform]">
    {/* SVG icon */}
  </a>
</div>
```

### 6. Navigation (`src/components/Navbar.jsx`)
- Sticky navigation (position: sticky, top: 0)
- Mobile-responsive with hamburger menu
- Active route highlighting using `useLocation` hook
- Logo component integration

### 7. Index.html Structure
- **Static SEO Meta Tags**: In `<head>` for crawler visibility
- **Canonical Tag**: Always includes static canonical in HTML
- **Favicon Links**: Multiple formats (ico, png sizes)
- **Open Graph Tags**: Static OG tags for social sharing
- **Twitter Card Tags**: Static Twitter meta tags
- **Noscript Navigation**: Static HTML links in `<noscript>` tag for crawlers (prevents orphan pages)
- **Schema.org**: Can be added via React components (see Home.jsx example)

---

## SEO Implementation

### Critical SEO Requirements

1. **Canonical Tags**
   - **Static**: Always present in `index.html` `<head>`
   - **Dynamic**: Updated by `SEOHead.jsx` component
   - **Format**: Absolute URLs, no trailing slash (except root)
   - **Matching**: Must match URLs in `sitemap.xml` exactly

2. **Meta Descriptions**
   - **Length**: 110-160 characters (optimal)
   - **Unique**: Each page must have a unique description
   - **Placement**: In `index.html` and updated by `SEOHead.jsx`

3. **Sitemap.xml** (`public/sitemap.xml`)
   - **Format**: XML sitemap following sitemaps.org schema
   - **Includes**: All main pages, project pages, location pages
   - **Elements**:
     - `<loc>`: Full URL (https://www.domain.com/path)
     - `<lastmod>`: Last modification date
     - `<changefreq>`: weekly/monthly
     - `<priority>`: 0.7-1.0

4. **Robots.txt** (`public/robots.txt`)
   - Allows all crawlers
   - Points to sitemap location

5. **Internal Linking**
   - **Footer Links**: Links to all main pages
   - **Location Links**: Links to location-specific pages
   - **Noscript Navigation**: Static HTML in `<noscript>` tag ensures crawlers can discover all pages
   - **No Orphan Pages**: Every page should have incoming internal links

6. **Structured Data (Schema.org)**
   - **Organization Schema**: Added on Home page
   - **Project Schema**: Added on project detail pages
   - Implemented via `<script type="application/ld+json">` in React components

### SEO Checklist for New Pages
- [ ] Add route to `App.jsx`
- [ ] Add page component with `<SEOHead>`
- [ ] Add entry to `scripts/generate-static-pages.js` pages array
- [ ] Add entry to `public/sitemap.xml`
- [ ] Add link in Footer (if main page) or noscript navigation
- [ ] Ensure canonical URL matches sitemap URL exactly
- [ ] Meta description is 110-160 characters
- [ ] Unique title format: "Page Title | Site Name"

---

## API Integrations

### PostHog Analytics (`src/lib/posthog.js`)
- **Initialization**: Called in `App.jsx` on mount
- **Page Tracking**: Automatic via `PageViewTracker` component
- **Domain Filtering**: Only tracks on allowed domains (production + localhost)
- **Environment Variable**: `VITE_POSTHOG_API_KEY`
- **Optional**: `VITE_POSTHOG_HOST` (defaults to https://app.posthog.com)

**Usage**:
```javascript
import { getPostHog } from './lib/posthog'

const posthog = getPostHog()
if (posthog) {
  posthog.capture('event_name', { property: 'value' })
}
```

### Resend Email (`api/send-email.js`)
- **Location**: `api/send-email.js` (Vercel serverless function)
- **Environment Variable**: `RESEND_API_KEY`
- **Endpoint**: `/api/send-email`
- **Method**: POST
- **Features**:
  - Sends notification email to business
  - Sends follow-up confirmation to customer
  - HTML email templates
  - Error handling

**Request Format**:
```javascript
POST /api/send-email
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

### Stripe (If Needed)
- **Not Currently Implemented**: Can be added when needed
- **Recommended**: Use Stripe Checkout or Elements
- **Environment Variables**: `VITE_STRIPE_PUBLISHABLE_KEY` (client), `STRIPE_SECRET_KEY` (server)

### Supabase (Optional)
- **Client**: `src/lib/supabaseClient.js`
- **Use Case**: Database, authentication, storage
- **Environment Variables**: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

---

## Build & Deployment

### Build Scripts (`package.json`)
```json
{
  "scripts": {
    "dev": "vite",                    // Local development (port 3000)
    "dev:api": "node server.js",     // Local API server (port 3001)
    "build": "node ./node_modules/vite/bin/vite.js build",
    "postbuild": "node scripts/generate-static-pages.js",  // Critical: SEO page generation
    "vercel-build": "npm run build && npm run postbuild",  // Vercel build command
    "preview": "vite preview",
    "optimize-images": "node scripts/optimize-images.js"
  }
}
```

### Vite Configuration (`vite.config.js`)
- **Port**: 3000 (development)
- **API Proxy**: `/api` → `http://localhost:3001` (development)
- **Build**: Code splitting for React vendor bundle
- **Output**: `dist/` directory

### Vercel Configuration (`vercel.json`)
```json
{
  "buildCommand": "npm run vercel-build",
  "outputDirectory": "dist",
  "framework": "vite",
  "trailingSlash": false,
  "cleanUrls": true,
  "rewrites": [
    { "source": "/api/:path*", "destination": "/api/:path*" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**Key Settings**:
- `trailingSlash: false`: URLs without trailing slashes
- `cleanUrls: true`: Clean URL structure
- `rewrites`: SPA fallback to index.html for client-side routing

### GitHub Integration
- **Required**: Connect Vercel project to GitHub repository
- **Environment Variables**: Set in Vercel dashboard (NEVER commit .env files)
- **Auto Deploy**: Pushes to main branch trigger deployments

### Environment Variables
**Client-Side** (prefixed with `VITE_`):
- `VITE_POSTHOG_API_KEY`
- `VITE_POSTHOG_HOST` (optional)
- `VITE_SUPABASE_URL` (if using Supabase)
- `VITE_SUPABASE_ANON_KEY` (if using Supabase)
- `VITE_STRIPE_PUBLISHABLE_KEY` (if using Stripe)

**Server-Side** (API routes):
- `RESEND_API_KEY`
- `STRIPE_SECRET_KEY` (if using Stripe)

**Critical**: `.gitignore` MUST exclude:
```
.env
.env.local
.env.production.local
.env.development.local
.env*.local
```

---

## File Patterns

### Page Component Pattern
```jsx
import { useEffect } from 'react'
import SEOHead from '../components/SEOHead'

function PageName() {
  const canonicalUrl = 'https://www.domain.com/page-path'
  
  useEffect(() => {
    // Schema.org structured data (if needed)
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(schemaData)
    document.head.appendChild(script)
    
    return () => {
      // Cleanup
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
        description="110-160 character description..."
      />
      {/* Page content */}
    </>
  )
}

export default PageName
```

### CSS Variable Pattern
```css
:root {
  --color-primary: #1a2332;
  --color-secondary: #2C2C2C;
  --color-accent: #C8102E;
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
}
```

### Button Pattern
```jsx
<Link to="/path" className="btn btn-primary">Button Text</Link>
<a href="/path" className="btn btn-outline">Button Text</a>
```

**Button Classes**:
- `btn btn-primary`: Primary action (red accent)
- `btn btn-secondary`: Secondary action
- `btn btn-outline`: Outline style
- `btn btn-outline-light`: Light outline for dark backgrounds

---

## Color Scheme & Typography

### Colors (CSS Variables)
- **Navy**: `#1a2332` (primary background, headers)
- **Charcoal**: `#2C2C2C` (text)
- **White**: `#FFFFFF` (text on dark, backgrounds)
- **Bone White**: `#F5F5F0` (light backgrounds)
- **Red Accent**: `#C8102E` (CTAs, highlights)
- **Red Hover**: `#A00D26` (hover states)

### Fonts
- **Headings**: Playfair Display (serif, weights: 400, 600, 700)
- **Body**: Inter (sans-serif, weights: 300, 400, 500, 600)

### Font Loading
- Preconnect to Google Fonts
- Load with `media="print" onload="this.media='all'"` for performance
- Fallback in `<noscript>` tag

---

## Important Notes

1. **Never Commit .env Files**: Always ensure `.gitignore` excludes environment files
2. **Static HTML Generation**: Critical for SEO - must run `postbuild` script
3. **Canonical URLs**: Must match sitemap URLs exactly (no trailing slashes)
4. **Meta Descriptions**: Keep between 110-160 characters
5. **Social Media Links**: Always include in footer with proper SVG icons
6. **Internal Linking**: Ensure all pages are linked in footer or noscript navigation
7. **PostHog Domain Filtering**: Only tracks on production domain + localhost
8. **Image Optimization**: Use `optimize-images` script before deploying
9. **Favicon Requirements**: Must be 48x48 minimum for Google recognition
10. **Responsive Design**: All components must be mobile-responsive

---

## Common Tasks

### Adding a New Page
1. Create component in `src/pages/`
2. Add route to `src/App.jsx`
3. Add entry to `scripts/generate-static-pages.js` pages array
4. Add entry to `public/sitemap.xml`
5. Add link in Footer or noscript navigation
6. Update `SEOHead` with proper canonical, title, description

### Adding a New API Integration
1. Create handler in `api/` directory
2. Add environment variable to Vercel dashboard
3. Update `.gitignore` if needed
4. Document in this context file

### Updating SEO Meta Tags
1. Update `index.html` for static tags
2. Update `SEOHead.jsx` if changing dynamic behavior
3. Update `scripts/generate-static-pages.js` for static generation
4. Verify canonical URLs match sitemap

### Deploying to Production
1. Ensure all environment variables are set in Vercel
2. Push to GitHub main branch
3. Vercel auto-deploys
4. Verify canonical tags, sitemap, and meta descriptions
5. Test PostHog tracking
6. Test email functionality (if using Resend)

---

**Last Updated**: 2025-01-20
**Template Version**: 1.0

