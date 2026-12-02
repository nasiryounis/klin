import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import { CloseIcon, MenuIcon } from './Icons.jsx'
import { navLinks } from '../data/content.js'
import './Navbar.css'

const SECTION_IDS = navLinks.map((link) => link.href.slice(1))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  // Add a bottom border once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link for the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu with Escape or when the viewport becomes wide.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Stop the page behind the open menu from scrolling.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Logo />

        <nav id="primary-nav" className="navbar__nav" data-open={open} aria-label="Primary">
          <ul className="navbar__links">
            {navLinks.map(({ label, href }) => {
              const id = href.slice(1)
              const isActive = active === id
              return (
                <li key={id}>
                  <a
                    href={href}
                    className={`navbar__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
            <li className="navbar__cta-mobile">
              <Button href="#contact" onClick={closeMenu}>
                Get Started
              </Button>
            </li>
          </ul>
        </nav>

        <div className="navbar__actions">
          <Button href="#contact" size="sm" className="navbar__cta">
            Get Started
          </Button>
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
