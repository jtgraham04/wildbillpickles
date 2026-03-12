import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { faqData } from '../data/products'

function FAQ() {
  const canonicalUrl = 'https://www.wildbillpickles.com/faq'
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    })
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script)
    }
  }, [])

  return (
    <>
      <SEOHead
        canonical={canonicalUrl}
        title="FAQ | Wild Bill Pickles - Frequently Asked Questions"
        description="Got questions about Wild Bill Pickles? Find answers about our habanero spiced pickles, ordering, shipping, Pickle Shine, and more. Austin, TX's spiciest FAQ!"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Frequently Asked <span className="text-fire">Questions</span></h1>
          <p>Everything you need to know about Wild Bill Pickles (and then some)</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container faq-container">
          <div className="faq-list">
            {faqData.map((item, index) => (
              <div
                key={index}
                className={`faq-item ${openIndex === index ? 'faq-item-open' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <span>{item.question}</span>
                  <span className="faq-toggle">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>
                <div className={`faq-answer ${openIndex === index ? 'faq-answer-open' : ''}`}>
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="faq-sidebar">
            <div className="faq-sidebar-card">
              <h3>🔥 Still Got Questions?</h3>
              <p>Can't find what you're looking for? We're here to help!</p>
              <div className="faq-sidebar-contact">
                <a href="tel:512-919-6803" className="btn btn-primary btn-block">
                  📞 Call 512-919-6803
                </a>
                <a href="mailto:Katie@wildbillpickles.com" className="btn btn-outline btn-block">
                  ✉️ Email Katie
                </a>
                <Link to="/contact" className="btn btn-outline btn-block">
                  📝 Contact Form
                </Link>
              </div>
            </div>

            <div className="faq-sidebar-card">
              <h3>🌶️ Quick Links</h3>
              <ul className="faq-quick-links">
                <li><Link to="/products">Browse Products</Link></li>
                <li><Link to="/products#pickle-spears">Habanero Pickle Spears</Link></li>
                <li><Link to="/products#pickle-shine">Pickle Shine</Link></li>
                <li><Link to="/products#spiced-olives">Spiced Olives</Link></li>
                <li><Link to="/about">Our Story</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-content">
          <h2>Ready to <span className="text-white">Try 'Em</span>?</h2>
          <p>Stop asking questions and start eating pickles. Pre-order now!</p>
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

export default FAQ
