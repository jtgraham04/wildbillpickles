import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const publicDir = path.join(__dirname, '..', 'public')
const imagesDir = path.join(publicDir, 'images')

const MAX_WIDTH = 1200
const QUALITY = 80

async function optimizeImages() {
  console.log('🔥 Optimizing images for Wild Bill Pickles...\n')

  if (!fs.existsSync(imagesDir)) {
    console.log('📁 Creating images directory...')
    fs.mkdirSync(imagesDir, { recursive: true })
    console.log('ℹ️  No images found to optimize. Add images to public/images/ and run again.')
    return
  }

  const files = fs.readdirSync(imagesDir)
  const imageFiles = files.filter(f =>
    /\.(jpg|jpeg|png|webp|gif)$/i.test(f)
  )

  if (imageFiles.length === 0) {
    console.log('ℹ️  No image files found in public/images/')
    return
  }

  let totalBefore = 0
  let totalAfter = 0

  for (const file of imageFiles) {
    const filePath = path.join(imagesDir, file)
    const stats = fs.statSync(filePath)
    totalBefore += stats.size

    try {
      const image = sharp(filePath)
      const metadata = await image.metadata()

      // Only resize if wider than MAX_WIDTH
      const resizeOptions = metadata.width > MAX_WIDTH
        ? { width: MAX_WIDTH, withoutEnlargement: true }
        : {}

      const ext = path.extname(file).toLowerCase()
      let outputBuffer

      if (ext === '.png') {
        outputBuffer = await image
          .resize(resizeOptions)
          .png({ quality: QUALITY, compressionLevel: 9 })
          .toBuffer()
      } else {
        outputBuffer = await image
          .resize(resizeOptions)
          .jpeg({ quality: QUALITY, mozjpeg: true })
          .toBuffer()
      }

      // Only write if smaller
      if (outputBuffer.length < stats.size) {
        fs.writeFileSync(filePath, outputBuffer)
        totalAfter += outputBuffer.length
        const savings = ((1 - outputBuffer.length / stats.size) * 100).toFixed(1)
        console.log(`  ✅ ${file}: ${formatBytes(stats.size)} → ${formatBytes(outputBuffer.length)} (${savings}% smaller)`)
      } else {
        totalAfter += stats.size
        console.log(`  ⏭️  ${file}: Already optimized`)
      }
    } catch (error) {
      totalAfter += stats.size
      console.log(`  ❌ ${file}: Error - ${error.message}`)
    }
  }

  console.log(`\n📊 Total: ${formatBytes(totalBefore)} → ${formatBytes(totalAfter)}`)
  const totalSavings = ((1 - totalAfter / totalBefore) * 100).toFixed(1)
  console.log(`🔥 Saved ${formatBytes(totalBefore - totalAfter)} (${totalSavings}%)`)
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

optimizeImages()
