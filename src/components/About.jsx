import { useId, useState } from 'react'
import Button from './Button.jsx'
import AboutArt from './AboutArt.jsx'
import './About.css'

export default function About() {
  const [expanded, setExpanded] = useState(false)
  const moreId = useId()

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media">
          <AboutArt />
        </div>

        <div className="about__body">
          <h2 id="about-title">A small studio with a big checklist</h2>
          <p className="lede">
            Kiln is an independent web design and development studio. For eight years we have
            helped clinics, restaurants, makers, and online shops get websites that look sharp and
            bring in real enquiries.
          </p>

          <div id={moreId} className="about__more" data-open={expanded}>
            <div className="about__more-inner">
              <p>
                Every project has one designer, one developer, and one project lead. You talk to
                the people building your site, never an account manager.
              </p>
              <p>
                We start with a one-hour call about your customers, then send a fixed quote and a
                launch date. After launch we stay on to handle updates, hosting, and fixes.
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls={moreId}
          >
            {expanded ? 'Show Less' : 'Read More'}
          </Button>
        </div>
      </div>
    </section>
  )
}
