import ProjectArt from './ProjectArt.jsx'
import { projects } from '../data/content.js'
import './Portfolio.css'

export default function Portfolio() {
  return (
    <section id="portfolio" className="section portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="section-head">
          <h2 id="portfolio-title">Recent work</h2>
          <p className="lede">A few sites we have built, each one planned around a single goal.</p>
        </div>

        <ul className="portfolio__grid">
          {projects.map(({ variant, type, name, text }) => (
            <li key={name} className="project">
              <div className="project__art">
                <ProjectArt variant={variant} label={`Preview of the ${name} website`} />
              </div>
              <div className="project__body">
                <span className="project__tag">{type}</span>
                <h3>{name}</h3>
                <p>{text}</p>
                <a className="project__link" href="#contact">
                  Start a similar project
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
