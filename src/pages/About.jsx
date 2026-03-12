import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'

function About() {
  const canonicalUrl = 'https://www.wildbillpickles.com/about'

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About Wild Bill Pickles",
      "description": "The story behind Wild Bill Pickles — habanero spiced pickles born from campfire tales and Austin, TX spirit.",
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "Organization",
        "name": "Wild Bill Pickles",
        "foundingLocation": {
          "@type": "Place",
          "name": "Austin, TX"
        }
      }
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
        title="About Wild Bill Pickles | Our Story from Austin, TX"
        description="Discover the story behind Wild Bill Pickles — habanero spiced pickles born from campfire tales and a wild Austin personality. Handcrafted with heat and heart."
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>The Story of <span className="text-fire">Wild Bill</span></h1>
          <p>From campfire dare to Austin's favorite habanero pickle</p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-content">
              <h2>Born Around the <span className="text-fire">Campfire</span></h2>
              <p className="about-lead">
                Every great story starts with a dare, a campfire, and something that's probably a bad idea. Wild Bill Pickles started exactly like that.
              </p>
              <p>
                Picture this: a starry Texas night, a roaring campfire, a group of friends, and Wild Bill saying, "You know what would make these pickles better? Habaneros." Everyone laughed. Then they tried it. Nobody laughed after that — they were too busy reaching for more.
              </p>
              <p>
                What started as a campfire experiment became a legend in the Austin, TX food scene. Word spread from BBQ competitions to tailgates, from camping trips to Christmas gift lists. People couldn't stop talking about the pickles with a personality as bold as their flavor.
              </p>
              <p>
                Today, Wild Bill Pickles is Austin's go-to for habanero spiced pickle spears, our famous Pickle Shine, and our brand-new Habanero Spiced Olives. Every batch is still handcrafted with the same spirit, the same fire, and the same philosophy: food should be fun, bold, and make you want to share it with everyone around the fire.
              </p>
            </div>
            <div className="about-story-image">
              <img
                src="/images/482046110_1190253846227259_414737458206717275_n.jpg"
                alt="Wild Bill Pickles - Where it all began"
                className="about-story-photo"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>What We're <span className="text-fire">About</span></h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌶️</div>
              <h3>Real Ingredients, Real Heat</h3>
              <p>No fake flavors or extracts. We use real habanero peppers, fresh dill, garlic, and quality spices in every single batch. You can taste the difference.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Small Batch, Big Heart</h3>
              <p>Every jar is handcrafted in small batches right here in Austin. We're not a factory — we're a family that loves pickles and loves making people smile.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🎉</div>
              <h3>Fun First</h3>
              <p>Life's too short for boring food. Our pickles are meant to be shared, dared, gifted, and enjoyed with the people you love. That's the Wild Bill way.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🏕️</div>
              <h3>Adventure Ready</h3>
              <p>Whether you're at a BBQ competition, a campsite, a tailgate, or just your backyard — Wild Bill Pickles go wherever the fun is.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team / Katie */}
      <section className="section">
        <div className="container">
          <div className="about-team-grid">
            <div className="about-team-image">
              <img
                src="/images/46167464_2241832105850084_482954031459729408_n.jpg"
                alt="The Wild Bill Pickles Crew"
                className="about-team-photo"
                loading="lazy"
              />
            </div>
            <div className="about-team-content">
              <h2>Meet the <span className="text-fire">Crew</span></h2>
              <p>
                Behind every jar of Wild Bill Pickles is a team that's as passionate about flavor as they are about fun. Led by Katie, who handles everything from orders to making sure every batch meets the Wild Bill standard of "Would this make someone's day?"
              </p>
              <p>
                Our small but mighty team handcrafts every product with care, tests every batch (tough job, someone's gotta do it), and makes sure that when you crack open a jar of Wild Bill Pickles, you're getting the best habanero spiced pickles this side of the Colorado River.
              </p>
              <p>
                Got questions? Want to place an order? Katie's got you covered.
              </p>
              <div className="about-contact-cta">
                <a href="mailto:Katie@wildbillpickles.com" className="btn btn-primary">
                  Email Katie
                </a>
                <a href="tel:512-919-6803" className="btn btn-outline">
                  Call 512-919-6803
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-content">
          <h2>Ready to Try the <span className="text-white">Legend</span>?</h2>
          <p>Grab a case, send a gift pack, or just try a jar. Once you go Wild Bill, you don't go back.</p>
          <div className="cta-buttons">
            <Link to="/products" className="btn btn-primary btn-lg">
              🌶️ See Our Products
            </Link>
            <Link to="/contact" className="btn btn-outline-light btn-lg">
              Pre-Order Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
