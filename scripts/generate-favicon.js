import sharp from 'sharp'
import toIco from 'to-ico'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const logoPath = path.join(__dirname, '..', 'public', 'logo.png')
const faviconPath = path.join(__dirname, '..', 'public', 'favicon.ico')

async function generateFavicon() {
  console.log('🔥 Generating favicon from logo.png...')

  if (!fs.existsSync(logoPath)) {
    console.error('❌ Error: public/logo.png not found. Please add your logo first.')
    process.exit(1)
  }

  try {
    // Generate multiple sizes
    const sizes = [16, 32, 48]
    const pngBuffers = await Promise.all(
      sizes.map(size =>
        sharp(logoPath)
          .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toBuffer()
      )
    )

    // Convert to ICO
    const icoBuffer = await toIco(pngBuffers)

    // Write favicon
    fs.writeFileSync(faviconPath, icoBuffer)
    console.log(`✅ Favicon generated: ${faviconPath}`)
    console.log(`   Sizes: ${sizes.join('x, ')}x`)
  } catch (error) {
    console.error('❌ Error generating favicon:', error.message)
    process.exit(1)
  }
}

generateFavicon()
