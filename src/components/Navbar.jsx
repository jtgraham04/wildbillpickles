import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Logo />
          <span className="navbar-brand">Wild Bill Pickles</span>
        </Link>

        <button
          className={`navbar-toggle ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          </li>
          <li>
            <Link to="/products" className={isActive('/products') ? 'active' : ''}>Products</Link>
          </li>
          <li>
            <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
          </li>
          <li>
            <Link to="/faq" className={isActive('/faq') ? 'active' : ''}>FAQ</Link>
          </li>
          <li>
            <Link to="/blog" className={isActive('/blog') ? 'active' : ''}>Blog</Link>
          </li>
          <li>
            <Link to="/contact" className={`navbar-cta ${isActive('/contact') ? 'active' : ''}`}>
              🔥 Order Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
