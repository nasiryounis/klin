import Button from './Button.jsx'
import HeroArt from './HeroArt.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title">Websites and apps that turn visitors into customers.</h1>
          <p className="lede hero__lede">
            Kiln is a web design and development studio for growing businesses. We plan, design,
            and launch fast, accessible sites in as little as four weeks.
          </p>
          <div className="hero__actions">
            <Button href="#contact">Get Started</Button>
            <Button href="#about" variant="secondary">
              Learn More
            </Button>
          </div>
        </div>

        <div className="hero__art">
          <HeroArt />
        </div>
      </div>
    </section>
  )
}
