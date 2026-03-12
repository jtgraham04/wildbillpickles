import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DOMAIN = 'https://www.wildbillpickles.com'

const pages = [
  {
    path: '/',
    canonical: DOMAIN,
    title: 'Wild Bill Pickles | Habanero Spiced Pickles from Austin, TX',
    description: 'Wild Bill Pickles serves up habanero spiced pickle spears, pickle shine, and spiced olives straight from Austin, TX. Campfire stories and bold flavors with a kick!'
  },
  {
    path: '/about',
    canonical: `${DOMAIN}/about`,
    title: 'About Wild Bill Pickles | Our Story from Austin, TX',
    description: 'Discover the story behind Wild Bill Pickles — habanero spiced pickles born from campfire tales and a wild Austin personality. Handcrafted with heat and heart.'
  },
  {
    path: '/products',
    canonical: `${DOMAIN}/products`,
    title: 'Products | Wild Bill Pickles - Habanero Spiced Pickles, Shine & Olives',
    description: "Shop Wild Bill Pickles' habanero spiced pickle spears, Pickle Shine brine, and spiced olives. Handcrafted in Austin, TX. Cases and gift packs available!"
  },
  {
    path: '/faq',
    canonical: `${DOMAIN}/faq`,
    title: 'FAQ | Wild Bill Pickles - Frequently Asked Questions',
    description: "Got questions about Wild Bill Pickles? Find answers about our habanero spiced pickles, ordering, shipping, Pickle Shine, and more. Austin, TX's spiciest FAQ!"
  },
  {
    path: '/blog',
    canonical: `${DOMAIN}/blog`,
    title: 'Blog & News | Wild Bill Pickles - Recipes, BBQ Tips & Stories',
    description: 'Read the Wild Bill Pickles blog for recipes, BBQ tips, gift guides, and stories from Austin, TX. Habanero pickle inspiration for every occasion!'
  },
  {
    path: '/contact',
    canonical: `${DOMAIN}/contact`,
    title: 'Contact Us | Wild Bill Pickles - Orders, Wholesale & More',
    description: 'Contact Wild Bill Pickles for orders, wholesale inquiries, gift packs, and more. Call 512-919-6803 or email Katie@wildbillpickles.com. Austin, TX.'
  }
]

const distPath = path.join(__dirname, '..', 'dist')

// Check if dist/index.html exists
const baseHTMLPath = path.join(distPath, 'index.html')
if (!fs.existsSync(baseHTMLPath)) {
  console.error('❌ Error: dist/index.html not found. Run build first.')
  process.exit(1)
}

const baseHTML = fs.readFileSync(baseHTMLPath, 'utf-8')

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
  console.log(`  ✅ Generated: ${page.path}`)
})

console.log(`\n🔥 ${pages.length} static pages generated successfully for Wild Bill Pickles!`)
