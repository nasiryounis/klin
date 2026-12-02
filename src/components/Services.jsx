import { iconMap } from './Icons.jsx'
import { services } from '../data/content.js'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="section section--mist services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <h2 id="services-title">What we build</h2>
          <p className="lede">Four services, one team. Hire us for one of them or all four.</p>
        </div>

        <ul className="services__grid">
          {services.map(({ icon, tone, title, text }) => {
            const Icon = iconMap[icon]
            return (
              <li key={title} className="service" data-tone={tone}>
                <span className="service__icon">
                  <Icon size={26} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
