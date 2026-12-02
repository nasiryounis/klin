import Logo from './Logo.jsx'
import { iconMap, MailIcon, PhoneIcon, PinIcon } from './Icons.jsx'
import { brand, contact, navLinks, socials } from '../data/content.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>{brand.description}</p>
          <ul className="footer__socials">
            {socials.map(({ label, href, icon }) => {
              const Icon = iconMap[icon]
              return (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon size={20} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h3>Quick links</h3>
          <ul>
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3>Contact us</h3>
          <ul className="footer__contact">
            <li>
              <MailIcon size={20} />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <PhoneIcon size={20} />
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <PinIcon size={20} />
              <span>{contact.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {new Date().getFullYear()} Kiln Studio. All rights reserved.</p>
      </div>
    </footer>
  )
}
