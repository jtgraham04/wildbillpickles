import { useState, useEffect } from 'react'
import SEOHead from '../components/SEOHead'
import { getPostHog } from '../lib/posthog'

function Contact() {
  const canonicalUrl = 'https://www.wildbillpickles.com/contact'

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
    orderType: 'Individual Jars'
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Wild Bill Pickles",
      "description": "Get in touch with Wild Bill Pickles for orders, wholesale inquiries, and more.",
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "Organization",
        "name": "Wild Bill Pickles",
        "telephone": "512-919-6803",
        "email": "Katie@wildbillpickles.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Austin",
          "addressRegion": "TX",
          "addressCountry": "US"
        }
      }
    })
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script)
    }
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ formData })
      })

      if (response.ok) {
        setStatus({
          type: 'success',
          message: '🔥 Message sent! Katie will get back to you faster than you can open a jar of pickles.'
        })
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: 'General Inquiry',
          message: '',
          orderType: 'Individual Jars'
        })

        // Track form submission
        const posthog = getPostHog()
        if (posthog) {
          posthog.capture('contact_form_submitted', {
            subject: formData.subject,
            order_type: formData.orderType
          })
        }
      } else {
        setStatus({
          type: 'error',
          message: 'Oops! Something went wrong. Please try calling us at 512-919-6803 or emailing Katie@wildbillpickles.com directly.'
        })
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Oops! Something went wrong. Please try calling us at 512-919-6803 or emailing Katie@wildbillpickles.com directly.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <SEOHead
        canonical={canonicalUrl}
        title="Contact Us | Wild Bill Pickles - Orders, Wholesale & More"
        description="Contact Wild Bill Pickles for orders, wholesale inquiries, gift packs, and more. Call 512-919-6803 or email Katie@wildbillpickles.com. Austin, TX."
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Get In <span className="text-fire">Touch</span></h1>
          <p>Pre-orders, wholesale, gift packs, or just want to say howdy — we'd love to hear from you!</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container contact-container">
          <div className="contact-form-wrapper">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Wild Bill Jr."
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">What's This About?</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Pre-Order">Pre-Order</option>
                    <option value="Wholesale Inquiry">Wholesale Inquiry</option>
                    <option value="Gift Packs">Gift Packs</option>
                    <option value="Event/Catering">Event / Catering</option>
                    <option value="Press/Media">Press / Media</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="orderType">Order Type</label>
                <select
                  id="orderType"
                  name="orderType"
                  value={formData.orderType}
                  onChange={handleChange}
                >
                  <option value="Individual Jars">Individual Jars</option>
                  <option value="Case Order">Case Order</option>
                  <option value="Gift Pack">Gift Pack</option>
                  <option value="Wholesale">Wholesale / Retail</option>
                  <option value="Not Ordering">Not Ordering — Just a Question</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell us what you need — how many jars, which products, delivery date, etc."
                ></textarea>
              </div>

              {status.message && (
                <div className={`form-status form-status-${status.type}`}>
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : '🔥 Send Message'}
              </button>
            </form>
          </div>

          <div className="contact-info-wrapper">
            <div className="contact-info-card">
              <h3>📞 Give Us a Call</h3>
              <a href="tel:512-919-6803" className="contact-info-highlight">
                512-919-6803
              </a>
              <p>Katie's got you covered for orders, questions, and pickle emergencies.</p>
            </div>

            <div className="contact-info-card">
              <h3>✉️ Email Us</h3>
              <a href="mailto:Katie@wildbillpickles.com" className="contact-info-highlight">
                Katie@wildbillpickles.com
              </a>
              <p>Drop us a line anytime. We'll get back to you quicker than a jalapeño kicks in.</p>
            </div>

            <div className="contact-info-card">
              <h3>📍 Based In</h3>
              <p className="contact-info-highlight">Austin, TX</p>
              <p>Born and raised in the Live Music Capital of the World. Keep Austin Spicy! 🌶️</p>
            </div>

            <div className="contact-info-card">
              <h3>📱 Follow Us</h3>
              <a
                href="https://www.facebook.com/wildbillpickles/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-block"
              >
                Wild Bill on Facebook
              </a>
              <p>Stay updated on new batches, events, and behind-the-scenes campfire content.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
