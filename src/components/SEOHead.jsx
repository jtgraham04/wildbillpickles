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
