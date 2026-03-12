import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { initPostHog, getPostHog } from './lib/posthog'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Blog from './pages/Blog'

function PageViewTracker() {
  const location = useLocation()

  useEffect(() => {
    const posthog = getPostHog()
    if (posthog) {
      posthog.capture('$pageview')
    }
  }, [location])

  return null
}

function App() {
  useEffect(() => {
    initPostHog()
  }, [])

  return (
    <Router>
      <ScrollToTop />
      <PageViewTracker />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  )
}

export default App
