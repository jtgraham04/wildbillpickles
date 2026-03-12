import http from 'http'

const PORT = process.env.PORT || 3001

const server = http.createServer(async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    res.writeHead(200)
    res.end()
    return
  }

  if (req.url === '/api/send-email' && req.method === 'POST') {
    let body = ''
    req.on('data', chunk => { body += chunk })
    req.on('end', async () => {
      try {
        const { formData } = JSON.parse(body)
        console.log('📧 Contact form submission received:')
        console.log('   Name:', formData.name)
        console.log('   Email:', formData.email)
        console.log('   Subject:', formData.subject)
        console.log('   Order Type:', formData.orderType)

        // In development, just log the form data
        // In production, the Vercel serverless function handles actual email sending
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ success: true, message: 'Email logged (dev mode)' }))
      } catch (error) {
        console.error('Error:', error)
        res.writeHead(500, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ error: 'Server error' }))
      }
    })
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Not found' }))
  }
})

server.listen(PORT, () => {
  console.log(`🔥 Wild Bill Pickles API server running on port ${PORT}`)
})
