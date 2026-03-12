import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section footer-brand">
          <img src="/images/304632153_564907055428611_2080558503640183902_n.jpg" alt="Wild Bill Pickles" className="footer-logo" width="80" height="80" />
          <h3>Wild Bill Pickles</h3>
          <p>Habanero spiced pickles with a story from the campfire and wild fun personality out of Austin, TX. Bold flavors. Big kicks. Good times.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Wild Bill</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/blog">Blog & News</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Our Products</h4>
          <ul>
            <li><Link to="/products#pickle-spears">Habanero Spiced Pickle Spears</Link></li>
            <li><Link to="/products#pickle-shine">Pickle Shine</Link></li>
            <li><Link to="/products#spiced-olives">Habanero Spiced Olives</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Get In Touch</h4>
          <ul className="footer-contact">
            <li>
              <a href="tel:512-919-6803" className="footer-contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                512-919-6803
              </a>
            </li>
            <li>
              <a href="mailto:Katie@wildbillpickles.com" className="footer-contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Katie@wildbillpickles.com
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="footer-social-links">
            <a
              href="https://www.facebook.com/wildbillpickles/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Facebook"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Wild Bill Pickles. All rights reserved. Austin, TX 🌶️</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
