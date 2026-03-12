import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { products } from '../data/products'

function Products() {
  const canonicalUrl = 'https://www.wildbillpickles.com/products'

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Wild Bill Pickles Products",
      "description": "Habanero spiced pickles, pickle shine, and spiced olives from Austin, TX",
      "url": canonicalUrl,
      "numberOfItems": products.length,
      "itemListElement": products.map((product, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Product",
          "name": product.name,
          "description": product.description,
          "brand": {
            "@type": "Brand",
            "name": "Wild Bill Pickles"
          }
        }
      }))
    })
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script)
    }
  }, [])

  // Handle hash scrolling
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }, [])

  return (
    <>
      <SEOHead
        canonical={canonicalUrl}
        title="Products | Wild Bill Pickles - Habanero Spiced Pickles, Shine & Olives"
        description="Shop Wild Bill Pickles' habanero spiced pickle spears, Pickle Shine brine, and spiced olives. Handcrafted in Austin, TX. Cases and gift packs available!"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Our <span className="text-fire">Products</span></h1>
          <p>Three bold flavors, one wild personality. Available in jars, cases, and gift packs.</p>
        </div>
      </section>

      {/* Products Detail */}
      <section className="section">
        <div className="container">
          {products.map((product, index) => (
            <div key={product.id} id={product.id} className={`product-detail ${index % 2 === 1 ? 'product-detail-reverse' : ''}`}>
              <div className="product-detail-image">
                <div className="product-detail-img-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-detail-img"
                    loading="lazy"
                  />
                  <div className="product-detail-badge">{product.badge}</div>
                </div>
              </div>
              <div className="product-detail-content">
                <h2>{product.name}</h2>
                <p className="product-detail-tagline">{product.tagline}</p>
                <p>{product.description}</p>
                <h3>What You Get:</h3>
                <ul className="product-features-list">
                  {product.features.map((feature, i) => (
                    <li key={i}>
                      <span className="feature-check">🔥</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="product-detail-cta">
                  <Link to="/contact" className="btn btn-primary">
                    Order Now
                  </Link>
                  <a href="tel:512-919-6803" className="btn btn-outline">
                    Call to Order
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bulk / Gift Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Cases & <span className="text-fire">Gift Packs</span></h2>
            <p>Perfect for holidays, BBQ competitions, corporate gifts, or just because you can't get enough</p>
          </div>
          <div className="gift-grid">
            <div className="gift-card">
              <div className="gift-icon">📦</div>
              <h3>Full Cases</h3>
              <p>Stock up for the season with a full case of your favorite Wild Bill products. Perfect for BBQ teams, events, and serious pickle lovers.</p>
              <Link to="/contact" className="btn btn-primary">Inquire About Cases</Link>
            </div>
            <div className="gift-card">
              <div className="gift-icon">🎁</div>
              <h3>Gift Packs</h3>
              <p>Give the gift of heat! Our curated gift packs include a selection of our best sellers, beautifully packaged and ready to blow minds.</p>
              <Link to="/contact" className="btn btn-primary">Order Gift Packs</Link>
            </div>
            <div className="gift-card">
              <div className="gift-icon">🏢</div>
              <h3>Wholesale & Retail</h3>
              <p>Own a liquor store, general store, or specialty shop? Let's talk about getting Wild Bill Pickles on your shelves.</p>
              <Link to="/contact" className="btn btn-primary">Wholesale Inquiry</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-content">
          <h2>Don't Wait — They <span className="text-white">Sell Out Fast</span>!</h2>
          <p>Pre-order your cases and gift packs now. New batch coming soon!</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary btn-lg">
              🔥 Pre-Order Now
            </Link>
            <a href="tel:512-919-6803" className="btn btn-outline-light btn-lg">
              📞 Call 512-919-6803
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Products
