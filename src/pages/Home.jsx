import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { products, testimonials } from '../data/products'

const heroImages = [
  '/images/304632153_564907055428611_2080558503640183902_n.jpg',
  '/images/466129160_9205210442845514_8709657247408586636_n.jpg',
  '/images/482046110_1190253846227259_414737458206717275_n.jpg',
  '/images/649893978_26765568509716436_4566069225464683701_n.jpg',
  '/images/649911181_26765568473049773_5168489974340171013_n.jpg',
  '/images/46167464_2241832105850084_482954031459729408_n.jpg',
]

function Home() {
  const canonicalUrl = 'https://www.wildbillpickles.com'
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }, [])

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index)
  }, [])

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isPaused, nextSlide])

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Wild Bill Pickles",
      "url": "https://www.wildbillpickles.com",
      "logo": "https://www.wildbillpickles.com/logo.png",
      "description": "Habanero spiced pickles, pickle shine, and spiced olives handcrafted in Austin, TX. Bold flavors with a wild campfire personality.",
      "telephone": "512-919-6803",
      "email": "Katie@wildbillpickles.com",
      "sameAs": [
        "https://www.facebook.com/wildbillpickles/"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Austin",
        "addressRegion": "TX",
        "addressCountry": "US"
      }
    })
    document.head.appendChild(script)

    const reviewScript = document.createElement('script')
    reviewScript.type = 'application/ld+json'
    reviewScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Wild Bill Pickles - Habanero Spiced Pickle Spears",
      "description": "Handcrafted habanero spiced dill pickle spears from Austin, TX",
      "brand": {
        "@type": "Brand",
        "name": "Wild Bill Pickles"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5",
        "reviewCount": "6",
        "bestRating": "5"
      },
      "review": testimonials.map(t => ({
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": t.rating,
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": t.name
        },
        "reviewBody": t.text
      }))
    })
    document.head.appendChild(reviewScript)

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script)
      if (document.head.contains(reviewScript)) document.head.removeChild(reviewScript)
    }
  }, [])

  return (
    <>
      <SEOHead
        canonical={canonicalUrl}
        title="Wild Bill Pickles | Habanero Spiced Pickles from Austin, TX"
        description="Wild Bill Pickles serves up habanero spiced pickle spears, pickle shine, and spiced olives straight from Austin, TX. Campfire stories and bold flavors with a kick!"
      />

      {/* Hero Section */}
      <section
        className="hero"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Carousel Background */}
        <div className="hero-carousel">
          {heroImages.map((img, index) => (
            <div
              key={index}
              className={`hero-carousel-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img
                src={img}
                alt={`Wild Bill Pickles ${index + 1}`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>
        <div className="hero-carousel-overlay"></div>

        {/* Carousel Controls */}
        <button
          className="hero-carousel-btn hero-carousel-prev"
          onClick={prevSlide}
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          className="hero-carousel-btn hero-carousel-next"
          onClick={nextSlide}
          aria-label="Next image"
        >
          ›
        </button>

        {/* Carousel Dots */}
        <div className="hero-carousel-dots">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`hero-carousel-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-badge">🔥 Handcrafted in Austin, TX</div>
          <h1>Pickles With a <span className="text-fire">Kick</span></h1>
          <p className="hero-subtitle">
            Habanero spiced pickles, pickle shine & spiced olives — born from campfire stories and a wild personality. Who's ready for some heat?!
          </p>
          <div className="hero-cta">
            <Link to="/products" className="btn btn-primary btn-lg">
              🌶️ See Our Products
            </Link>
            <Link to="/contact" className="btn btn-outline-light btn-lg">
              Pre-Order Now
            </Link>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-item">
              <span className="hero-trust-icon">⭐</span>
              <span>5-Star Reviews</span>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-icon">🏆</span>
              <span>BBQ Competition Favorite</span>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-icon">📦</span>
              <span>Cases & Gift Packs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="section products-overview">
        <div className="container">
          <div className="section-header">
            <h2>Our <span className="text-fire">Fiery</span> Products</h2>
            <p>Three ways to bring the heat to your table, tailgate, or campsite</p>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-card-badge">{product.badge}</div>
                <div className="product-card-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-card-img"
                    loading="lazy"
                  />
                </div>
                <div className="product-card-content">
                  <h3>{product.name}</h3>
                  <p className="product-card-tagline">{product.tagline}</p>
                  <p>{product.description.substring(0, 120)}...</p>
                  <Link to={`/products#${product.id}`} className="btn btn-primary">
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Wild Bill Section */}
      <section className="section why-section">
        <div className="container">
          <div className="why-grid">
            <div className="why-content">
              <h2>Why <span className="text-fire">Wild Bill</span>?</h2>
              <p className="why-lead">We're not your average pickle company. We're the pickle company your average pickle company warns you about.</p>
              <div className="why-features">
                <div className="why-feature">
                  <span className="why-feature-icon">🔥</span>
                  <div>
                    <h3>Real Habanero Heat</h3>
                    <p>No artificial flavors. Real habanero peppers in every batch for that authentic kick.</p>
                  </div>
                </div>
                <div className="why-feature">
                  <span className="why-feature-icon">🤠</span>
                  <div>
                    <h3>Austin Born & Bred</h3>
                    <p>Handcrafted in small batches right here in Austin, TX with locally sourced ingredients.</p>
                  </div>
                </div>
                <div className="why-feature">
                  <span className="why-feature-icon">🎁</span>
                  <div>
                    <h3>Perfect for Gifting</h3>
                    <p>Our gift packs and cases make unforgettable presents. They'll thank you. Then they'll order more.</p>
                  </div>
                </div>
                <div className="why-feature">
                  <span className="why-feature-icon">🏕️</span>
                  <div>
                    <h3>Campfire Approved</h3>
                    <p>From BBQ competitions to camping trips, Wild Bill Pickles are the ultimate outdoor companion.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="why-image">
              <img
                src="/images/46167464_2241832105850084_482954031459729408_n.jpg"
                alt="Wild Bill Pickles campfire style"
                className="why-image-photo"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What the <span className="text-fire">Fans</span> Say</h2>
            <p>Don't just take our word for it — hear from the Wild Bill community</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-stars">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.location}</span>
                  <span className="testimonial-product">{testimonial.product}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container cta-content">
          <h2>Ready to Bring the <span className="text-white">Heat</span>?</h2>
          <p>Pre-order your cases and gift packs now before we run out. New batch coming soon!</p>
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

export default Home
