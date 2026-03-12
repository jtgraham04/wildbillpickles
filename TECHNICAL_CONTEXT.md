# Technical Context: Website Development Patterns

> **Read this when**: Building components, implementing features, understanding code architecture

## Table of Contents
1. [Technology Stack](#technology-stack)
2. [Project Structure](#project-structure)
3. [Component Patterns](#component-patterns)
4. [SEO Implementation](#seo-implementation)
5. [API Integrations](#api-integrations)
6. [Build & Deployment](#build--deployment)
7. [Common Patterns](#common-patterns)

---

## Technology Stack

### Core Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "posthog-js": "^1.299.0",
  "resend": "^3.5.0",
  "@supabase/supabase-js": "^2.45.2"
}
```

### Dev Dependencies
```json
{
  "vite": "^5.0.0",
  "@vitejs/plugin-react": "^4.2.1",
  "sharp": "^0.34.5",
  "to-ico": "^2.2.2"
}
```

### Hosting & Deployment
- **Hosting**: Vercel (serverless)
- **CI/CD**: GitHub auto-deploy on push to main
- **Build Tool**: Vite 5.0.0
- **Runtime**: Node.js (ES Modules)

---

## Project Structure

```
project-root/
├── api/                          # Vercel serverless functions
│   └── send-email.js            # Resend email handler
├── dist/                         # Build output (gitignored)
├── public/
│   ├── logo.png                 # 255x259 logo
│   ├── favicon.ico              # Multi-size favicon (16, 32, 48)
│   ├── robots.txt               # Crawler instructions
│   ├── sitemap.xml              # XML sitemap
│   └── [image-folders]/
├── scripts/
│   ├── generate-static-pages.js # **CRITICAL** Post-build SEO
│   ├── generate-favicon.js      # Logo → Favicon converter
│   └── optimize-images.js       # Image optimization
├── src/
│   ├── components/
│   │   ├── SEOHead.jsx         # Dynamic meta tags
│   │   ├── Navbar.jsx          # Sticky navigation
│   │   ├── Footer.jsx          # Footer with social links
│   │   ├── Logo.jsx            # Logo component
│   │   ├── ScrollToTop.jsx     # Scroll restoration
│   │   └── AnimatedPageHeader.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Contact.jsx
│   │   ├── ProjectDetail.jsx
│   │   └── locations/          # Location pages
│   ├── lib/
│   │   ├── posthog.js          # PostHog init
│   │   └── supabaseClient.js   # Supabase client
│   ├── data/
│   │   └── projects.js         # Static data
│   ├── utils/
│   ├── App.jsx                 # Router & routes
│   ├── main.jsx                # React entry
│   └── styles.css              # Global CSS
├── index.html                   # Root HTML
├── vite.config.js
├── vercel.json
├── package.json
├── .gitignore                   # **MUST exclude .env**
└── .env                         # **NEVER COMMIT**
```

---

## Component Patterns

### 1. Page Component Template

```jsx
import { useEffect } from 'react'
import SEOHead from '../components/SEOHead'

function PageName() {
  const canonicalUrl = 'https://www.domain.com/page-path'
  
  // Add Schema.org structured data
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Page Title",
      "description": "Page description",
      "url": canonicalUrl
    })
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
        description="110-160 character description optimized for SEO..."
      />
      
      <div className="page-container">
        <h1>Page Title</h1>
        {/* Page content */}
      </div>
    </>
  )
}

export default PageName
```

### 2. SEOHead Component (`src/components/SEOHead.jsx`)

**Purpose**: Dynamically update meta tags before paint

```jsx
import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

function SEOHead({ canonical, title, description }) {
  const location = useLocation()
  
  useLayoutEffect(() => {
    // Update title
    document.title = title
    
    // Update description
    const descMeta = document.querySelector('meta[name="description"]')
    if (descMeta) descMeta.content = description
    
    // Update canonical
    const canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalLink) canonicalLink.href = canonical
    
    // Update Open Graph tags
    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.content = canonical
    
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = title
    
    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.content = description
    
    // Update Twitter Card tags
    const twitterUrl = document.querySelector('meta[property="twitter:url"]')
    if (twitterUrl) twitterUrl.content = canonical
    
    const twitterTitle = document.querySelector('meta[property="twitter:title"]')
    if (twitterTitle) twitterTitle.content = title
    
    const twitterDesc = document.querySelector('meta[property="twitter:description"]')
    if (twitterDesc) twitterDesc.content = description
  }, [canonical, title, description, location])
  
  return null
}

export default SEOHead
```

### 3. Navbar Component (`src/components/Navbar.jsx`)

**Features**:
- Sticky positioning
- Mobile hamburger menu
- Active route highlighting
- Logo integration

```jsx
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Logo />
        </Link>
        
        <button 
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
          <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link></li>
          <li><Link to="/services" className={isActive('/services') ? 'active' : ''}>Services</Link></li>
          <li><Link to="/portfolio" className={isActive('/portfolio') ? 'active' : ''}>Portfolio</Link></li>
          <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
```

### 4. Footer Component (`src/components/Footer.jsx`)

**REQUIRED SECTIONS**:
1. Company branding/logo
2. Quick Links (main navigation)
3. Service Areas (if applicable)
4. Contact information
5. **Social Media Links** (MANDATORY)

```jsx
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>Company Name</h3>
          <p>Brief company description</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Service Areas</h4>
          <ul>
            <li><Link to="/locations/city-1">City 1</Link></li>
            <li><Link to="/locations/city-2">City 2</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Phone: (555) 123-4567</p>
          <p>Email: info@company.com</p>
        </div>
        
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="footer-social-links">
            <a href="https://facebook.com/..." target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              {/* Facebook SVG icon */}
            </a>
            <a href="https://instagram.com/..." target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              {/* Instagram SVG icon */}
            </a>
            <a href="https://tiktok.com/@..." target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              {/* TikTok SVG icon */}
            </a>
            <a href="https://youtube.com/@..." target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              {/* YouTube SVG icon */}
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Company Name. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
```

### 5. App Router (`src/App.jsx`)

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { getPostHog } from './lib/posthog'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'

// PageViewTracker component for PostHog
function PageViewTracker() {
  const location = useLocation()
  
  useEffect(() => {
    const posthog = getPostHog()
    if (posthog) {
      posthog.capture('$pageview')
    }
  }, [location])
  
  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <PageViewTracker />
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
      <Footer />
    </Router>
  )
}

export default App
```

---

## SEO Implementation

### Critical SEO Components

#### 1. Static HTML Generation (MOST IMPORTANT)

**File**: `scripts/generate-static-pages.js`

**Purpose**: Generates static HTML files with unique SEO metadata for each route

```javascript
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const pages = [
  {
    path: '/',
    canonical: 'https://www.domain.com',
    title: 'Home | Company Name',
    description: 'Professional description 110-160 characters...'
  },
  {
    path: '/about',
    canonical: 'https://www.domain.com/about',
    title: 'About Us | Company Name',
    description: 'About page description 110-160 characters...'
  },
  // Add all pages here
]

const distPath = path.join(__dirname, '..', 'dist')
const baseHTML = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8')

pages.forEach(page => {
  let html = baseHTML
  
  // Replace canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${page.canonical}">`
  )
  
  // Replace title
  html = html.replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
  
  // Replace description
  html = html.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${page.description}">`
  )
  
  // Replace OG tags
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${page.canonical}">`
  )
  html = html.replace(
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${page.title}">`
  )
  html = html.replace(
    /<meta property="og:description" content="[^"]*">/,
    `<meta property="og:description" content="${page.description}">`
  )
  
  // Replace Twitter tags
  html = html.replace(
    /<meta property="twitter:url" content="[^"]*">/,
    `<meta property="twitter:url" content="${page.canonical}">`
  )
  html = html.replace(
    /<meta property="twitter:title" content="[^"]*">/,
    `<meta property="twitter:title" content="${page.title}">`
  )
  html = html.replace(
    /<meta property="twitter:description" content="[^"]*">/,
    `<meta property="twitter:description" content="${page.description}">`
  )
  
  // Write file
  const outputDir = page.path === '/' ? distPath : path.join(distPath, page.path.slice(1))
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }
  fs.writeFileSync(path.join(outputDir, 'index.html'), html)
})

console.log('✅ Static pages generated successfully')
```

#### 2. Sitemap.xml (`public/sitemap.xml`)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.domain.com</loc>
    <lastmod>2025-01-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.domain.com/about</loc>
    <lastmod>2025-01-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Add all pages -->
</urlset>
```

#### 3. Robots.txt (`public/robots.txt`)

```
User-agent: *
Allow: /

Sitemap: https://www.domain.com/sitemap.xml
```

#### 4. SEO Checklist for New Pages

- [ ] Add route to `App.jsx`
- [ ] Create page component with `<SEOHead>`
- [ ] Add entry to `scripts/generate-static-pages.js`
- [ ] Add entry to `public/sitemap.xml`
- [ ] Add link in Footer or noscript navigation
- [ ] Canonical URL matches sitemap URL exactly
- [ ] Meta description is 110-160 characters
- [ ] Title format: "Page Title | Site Name"

---

## API Integrations

### PostHog Analytics

**File**: `src/lib/posthog.js`

```javascript
import posthog from 'posthog-js'

let posthogInstance = null

export function initPostHog() {
  const apiKey = import.meta.env.VITE_POSTHOG_API_KEY
  const host = import.meta.env.VITE_POSTHOG_HOST || 'https://app.posthog.com'
  
  if (!apiKey) {
    console.warn('PostHog API key not found')
    return null
  }
  
  // Only track on production domain and localhost
  const allowedDomains = ['localhost', 'www.domain.com']
  const currentDomain = window.location.hostname
  
  if (!allowedDomains.includes(currentDomain)) {
    console.log('PostHog disabled for:', currentDomain)
    return null
  }
  
  posthogInstance = posthog.init(apiKey, {
    api_host: host,
    loaded: (posthog) => {
      if (import.meta.env.DEV) {
        console.log('PostHog initialized')
      }
    }
  })
  
  return posthogInstance
}

export function getPostHog() {
  return posthogInstance
}
```

**Usage in App.jsx**:
```jsx
import { initPostHog } from './lib/posthog'

useEffect(() => {
  initPostHog()
}, [])
```

### Resend Email

**File**: `api/send-email.js`

```javascript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  
  const { formData } = req.body
  
  try {
    const data = await resend.emails.send({
      from: 'noreply@domain.com',
      to: 'contact@domain.com',
      subject: `New Contact Form: ${formData.subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Phone:</strong> ${formData.phone}</p>
        <p><strong>Message:</strong></p>
        <p>${formData.message}</p>
      `
    })
    
    return res.status(200).json({ success: true, data })
  } catch (error) {
    console.error('Email send error:', error)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
```

---

## Build & Deployment

### package.json Scripts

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

### vite.config.js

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
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  }
})
```

### vercel.json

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

---

## Common Patterns

### CSS Variables

```css
:root {
  --color-primary: #1a2332;
  --color-secondary: #2C2C2C;
  --color-accent: #C8102E;
  --color-accent-hover: #A00D26;
  --color-white: #FFFFFF;
  --color-bone: #F5F5F0;
  
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  
  --transition: all 0.3s ease;
}
```

### Button Classes

```css
.btn {
  padding: 12px 24px;
  border-radius: 4px;
  text-decoration: none;
  transition: var(--transition);
  font-weight: 600;
}

.btn-primary {
  background: var(--color-accent);
  color: var(--color-white);
}

.btn-primary:hover {
  background: var(--color-accent-hover);
}

.btn-outline {
  border: 2px solid var(--color-accent);
  color: var(--color-accent);
  background: transparent;
}

.btn-outline:hover {
  background: var(--color-accent);
  color: var(--color-white);
}
```

### Container Pattern

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
}

@media (min-width: 768px) {
  .container {
    padding: 0 40px;
  }
}
```

### Responsive Breakpoints

```css
/* Mobile: Default */
/* Tablet: 768px */
@media (min-width: 768px) { }

/* Desktop: 1024px */
@media (min-width: 1024px) { }

/* Large Desktop: 1440px */
@media (min-width: 1440px) { }
```

---

## Critical Reminders

1. ⚠️ **Never commit .env files** - Always verify .gitignore
2. ⚠️ **Always run postbuild script** - Critical for SEO
3. ⚠️ **Match canonical URLs to sitemap** - Exact matching required
4. ⚠️ **Keep meta descriptions 110-160 chars** - SEO standard
5. ⚠️ **Include social media links in footer** - Client requirement
6. ⚠️ **PostHog domain filtering** - Only track production + localhost
7. ⚠️ **Vercel build uses vercel-build** - Includes postbuild
8. ⚠️ **All pages need internal links** - No orphan pages
9. ⚠️ **Noscript navigation required** - For crawlers
10. ⚠️ **Favicon must be 48x48 minimum** - Google requirement

---

**Last Updated**: 2025-01-20  
**Template Version**: 2.0
