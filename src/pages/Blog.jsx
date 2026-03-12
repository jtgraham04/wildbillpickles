import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { blogPosts } from '../data/products'

function Blog() {
  const canonicalUrl = 'https://www.wildbillpickles.com/blog'

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Wild Bill Pickles Blog",
      "description": "Recipes, BBQ tips, and stories from Wild Bill Pickles in Austin, TX",
      "url": canonicalUrl,
      "blogPost": blogPosts.map(post => ({
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.excerpt,
        "datePublished": post.date,
        "author": {
          "@type": "Organization",
          "name": "Wild Bill Pickles"
        }
      }))
    })
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script)
    }
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <>
      <SEOHead
        canonical={canonicalUrl}
        title="Blog & News | Wild Bill Pickles - Recipes, BBQ Tips & Stories"
        description="Read the Wild Bill Pickles blog for recipes, BBQ tips, gift guides, and stories from Austin, TX. Habanero pickle inspiration for every occasion!"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Blog & <span className="text-fire">News</span></h1>
          <p>Recipes, tips, stories, and all things Wild Bill. Pull up a chair by the fire.</p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card-image">
                  <div className="blog-card-placeholder">
                    <span>
                      {post.category === 'Recipes' ? '🍹' : post.category === 'BBQ Tips' ? '🔥' : '🎁'}
                    </span>
                  </div>
                  <span className="blog-card-category">{post.category}</span>
                </div>
                <div className="blog-card-content">
                  <time className="blog-card-date">{formatDate(post.date)}</time>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <span className="blog-card-link">
                    Read More →
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="blog-newsletter">
            <div className="blog-newsletter-content">
              <h2>🔥 Stay in the Loop</h2>
              <p>Get notified about new batches, recipes, and Wild Bill adventures. No spam, just pickles.</p>
              <div className="blog-newsletter-cta">
                <a
                  href="https://www.facebook.com/wildbillpickles/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  Follow Us on Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Coming <span className="text-fire">Soon</span></h2>
            <p>More wild stories, recipes, and behind-the-scenes content on the way</p>
          </div>
          <div className="coming-soon-grid">
            <div className="coming-soon-card">
              <span className="coming-soon-icon">🏕️</span>
              <h3>Campfire Stories</h3>
              <p>The tales behind Wild Bill — from the first dare to the latest batch.</p>
            </div>
            <div className="coming-soon-card">
              <span className="coming-soon-icon">🍖</span>
              <h3>BBQ Pairing Guide</h3>
              <p>Which Wild Bill product goes with which cut? We've got you covered.</p>
            </div>
            <div className="coming-soon-card">
              <span className="coming-soon-icon">🍸</span>
              <h3>Cocktail Recipes</h3>
              <p>Pickle Shine cocktails that'll make you the hit of every party.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-content">
          <h2>Want to Try Before You <span className="text-white">Read</span>?</h2>
          <p>Skip the blog and go straight to the good stuff. Pre-order now!</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary btn-lg">
              🔥 Pre-Order Now
            </Link>
            <Link to="/products" className="btn btn-outline-light btn-lg">
              See Products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Blog
