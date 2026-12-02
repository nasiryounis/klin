import Button from './Button.jsx'
import { contact } from '../data/content.js'
import './CallToAction.css'

const mailto = `mailto:${contact.email}?subject=${encodeURIComponent('New project enquiry')}`

export default function CallToAction() {
  return (
    <section id="contact" className="section section--tight-top cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__banner on-dark">
          <div className="cta__content">
            <h2 id="cta-title">Ready for a site that earns its keep?</h2>
            <p>
              Tell us about your business. We will reply within one working day with a fixed quote
              and a launch date.
            </p>
            <div className="cta__actions">
              <Button href={mailto} variant="sun">
                Book a Free Call
              </Button>
              <Button href="#portfolio" variant="secondary">
                See Our Work
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
