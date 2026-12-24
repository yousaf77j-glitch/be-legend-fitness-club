import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, ChevronRight, Dumbbell, HeartPulse,
  Mail, MapPin, Menu, Phone, Play, ShieldCheck, Star, Users, Camera,
  X, Zap,
} from 'lucide-react'
import './App.css'

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85',
  about: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85',
}

const facilities = [
  { title: 'Modern Strength Equipment', text: 'A dedicated strength area designed for controlled, effective training.', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85' },
  { title: 'Free Weights & Dumbbells', text: 'Versatile free-weight options for focused strength and muscle work.', image: 'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?auto=format&fit=crop&w=900&q=85' },
  { title: 'Cardio Training Zone', text: 'Cardio equipment to support endurance and overall conditioning.', image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=85' },
  { title: 'Weight Training Area', text: 'Purpose-built space for progressive resistance and heavy training.', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85' },
  { title: 'Functional Fitness Space', text: 'Open training areas for mobility, conditioning and functional movement.', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85' },
  { title: 'Professional Environment', text: 'A focused atmosphere built around consistency and daily progress.', image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=900&q=85' },
]

const programs = [
  { title: 'Strength Training', text: 'Structured resistance sessions focused on building dependable strength.', image: facilities[0].image },
  { title: 'Weight Training', text: 'Progressive weight-based work for performance and physical development.', image: facilities[3].image },
  { title: 'Cardio & Endurance', text: 'Training options to build stamina and improve cardiovascular fitness.', image: facilities[2].image },
  { title: 'Muscle Building', text: 'Targeted training that emphasizes muscle development and technique.', image: 'https://images.unsplash.com/photo-1586401100295-7a8096fd231a?auto=format&fit=crop&w=900&q=85' },
  { title: 'General Fitness', text: 'A balanced approach to feel stronger, move better and stay active.', image: facilities[4].image },
  { title: 'Personal Training', text: 'Individual guidance and workout structure tailored to personal goals.', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85' },
]

const gallery = [
  { src: IMAGES.hero, alt: 'Gym interior with strength training equipment' },
  { src: facilities[0].image, alt: 'Strength training athlete in the gym' },
  { src: facilities[1].image, alt: 'Free weights and dumbbells' },
  { src: facilities[2].image, alt: 'Cardio workout equipment' },
  { src: facilities[4].image, alt: 'Functional fitness training space' },
  { src: facilities[5].image, alt: 'Professional gym workout environment' },
]

const navLinks = [
  ['Home', 'home'], ['About', 'about'], ['Facilities', 'facilities'],
  ['Programs', 'programs'], ['Gallery', 'gallery'], ['Contact', 'contact'],
] as const

const reveal = { initial: { opacity: 0, y: 34 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.65 } }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useAppScrolled()
  const [lightbox, setLightbox] = useState<string | null>(null)

  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  const whatsapp = 'https://wa.me/923164609209?text=' + encodeURIComponent('Hi Be Legend Fitness Club, I am interested in joining the gym.')
  const directions = 'https://www.google.com/maps/dir/?api=1&destination=Be+Legend+Fitness+Club,+8-C+Main,+Block+C,+Faisal+Town,+Lahore'

  return (
    <div className="app">
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="brand" href="#home" aria-label="Be Legend home">
          <span className="brand-mark"><Dumbbell size={22} /></span>
          <span><strong>BE LEGEND</strong><small>FITNESS CLUB</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Join Now <ArrowRight size={16} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              {navLinks.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
              <a className="nav-cta mobile" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Join Now</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="hero" id="home" style={{ backgroundImage: `url(${IMAGES.hero})` }}>
          <div className="hero-overlay" />
          <div className="hero-grid" />
          <motion.div className="hero-content" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85 }}>
            <div className="eyebrow"><span /> LAHORE'S TRAINING CLUB</div>
            <h1>BUILD YOUR BODY.<br /><em>DEFINE YOUR LEGACY.</em></h1>
            <p>Your journey to strength, confidence, and greatness starts here. Train harder. Become stronger. Be Legendary.</p>
            <div className="hero-actions">
              <a className="button button-lime" href={whatsapp} target="_blank" rel="noreferrer">Join Our Gym <ArrowRight size={18} /></a>
              <a className="button button-ghost" href="#facilities">Explore Facilities <ChevronRight size={18} /></a>
            </div>
          </motion.div>
          <a className="hero-scroll" href="#about"><span>SCROLL</span><i /></a>
        </section>

        <section className="section about" id="about">
          <motion.div className="about-image" {...reveal}>
            <img src={IMAGES.about} alt="Athlete training with gym equipment" />
            <div className="experience-badge"><strong>4.4</strong><span><Star fill="currentColor" /> GOOGLE RATING</span></div>
          </motion.div>
          <motion.div className="about-copy" {...reveal}>
            <div className="section-kicker">ABOUT THE CLUB</div>
            <h2>MORE THAN A GYM.<br /><em>IT'S A LIFESTYLE.</em></h2>
            <p className="lead">Be Legend Fitness Club brings together a fitness-focused environment, strength and conditioning, and a supportive atmosphere built for progress.</p>
            <p>Whether you are beginning a new training routine or pushing your performance further, our club offers multiple workout options and a motivating space to stay consistent.</p>
            <div className="about-points">
              <div><Dumbbell /><span><strong>Strength & conditioning</strong><small>Training space for focused sessions</small></span></div>
              <div><Users /><span><strong>Supportive community</strong><small>A motivating fitness atmosphere</small></span></div>
            </div>
            <a className="text-link" href="#facilities">Discover our facilities <ArrowRight size={17} /></a>
          </motion.div>
        </section>

        <section className="section facilities" id="facilities">
          <motion.div className="section-heading" {...reveal}>
            <div><div className="section-kicker">TRAINING ENVIRONMENT</div><h2>BUILT FOR <em>PERFORMANCE.</em></h2></div>
            <p>Explore the types of training spaces and equipment available.</p>
          </motion.div>
          <div className="facility-grid">
            {facilities.map((item, i) => (
              <motion.article className="facility-card" key={item.title} {...reveal} transition={{ duration: .55, delay: i * .06 }}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="card-shade" />
                <div className="facility-number">0{i + 1}</div>
                <div className="facility-content"><h3>{item.title}</h3><p>{item.text}</p></div>
              </motion.article>
            ))}
          </div>
          <p className="facility-note">Facility offerings are presented as illustrative categories and should be confirmed directly with the club.</p>
        </section>

        <section className="section programs" id="programs">
          <motion.div className="section-heading centered" {...reveal}>
            <div className="section-kicker">FIND YOUR FOCUS</div>
            <h2>TRAINING <em>PROGRAMS.</em></h2>
            <p>Multiple ways to train, improve and move forward.</p>
          </motion.div>
          <div className="program-grid">
            {programs.map((program, i) => (
              <motion.article className="program-card" key={program.title} {...reveal} transition={{ duration: .55, delay: i * .05 }}>
                <div className="program-image"><img src={program.image} alt={program.title} loading="lazy" /><span>0{i + 1}</span></div>
                <div className="program-copy"><h3>{program.title}</h3><p>{program.text}</p><a href={whatsapp} target="_blank" rel="noreferrer" aria-label={`Ask about ${program.title}`}><ArrowRight /></a></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="why">
          <div className="why-inner">
            <motion.div className="why-copy" {...reveal}>
              <div className="section-kicker">THE BE LEGEND STANDARD</div>
              <h2>YOUR FITNESS.<br /><em>YOUR LEGACY.</em></h2>
              <p>A focused place to show up, train consistently and work toward your personal fitness goals.</p>
            </motion.div>
            <div className="why-list">
              {[
                [Dumbbell, 'Fitness-focused environment', 'A training atmosphere designed to keep you engaged.'],
                [Zap, 'Modern training atmosphere', 'A dynamic setting for varied workout sessions.'],
                [HeartPulse, 'Multiple workout options', 'Strength, cardio and general fitness possibilities.'],
                [Users, 'Supportive fitness community', 'Motivation and encouragement from a shared fitness mindset.'],
              ].map(([Icon, title, text], i) => (
                <motion.div className="why-item" key={String(title)} {...reveal} transition={{ duration: .55, delay: i * .08 }}>
                  <div className="why-icon">{typeof Icon !== 'string' && <Icon size={25} />}</div>
                  <div><h3>{String(title)}</h3><p>{String(text)}</p></div>
                  <ChevronRight className="why-arrow" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section gallery" id="gallery">
          <motion.div className="section-heading" {...reveal}>
            <div><div className="section-kicker">CLUB GALLERY</div><h2>WHERE WORK <em>HAPPENS.</em></h2></div>
            <p>Inside the environment built for training.</p>
          </motion.div>
          <div className="gallery-grid">
            {gallery.map((image, i) => (
              <motion.button className={`gallery-item gallery-${i + 1}`} key={image.src} onClick={() => setLightbox(image.src)} aria-label={`Preview ${image.alt}`} {...reveal}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span><Play fill="currentColor" /> View</span>
              </motion.button>
            ))}
          </div>
        </section>

        <section className="reviews">
          <motion.div className="rating" {...reveal}>
            <div className="rating-number">4.4</div>
            <div className="rating-copy"><div className="stars">{[1,2,3,4,5].map(n => <Star key={n} fill="currentColor" />)}</div><strong>Google Rating</strong><span>Based on 110 reviews</span></div>
          </motion.div>
          <motion.div className="review-message" {...reveal}>
            <ShieldCheck />
            <div><strong>Trusted local fitness club</strong><p>Visit Be Legend Fitness Club and experience the training environment for yourself.</p></div>
          </motion.div>
        </section>

        <section className="cta">
          <div className="cta-bg" />
          <motion.div {...reveal}>
            <div className="section-kicker">START TODAY</div>
            <h2>READY TO BECOME <em>LEGENDARY?</em></h2>
            <p>Take the first step towards a stronger and healthier lifestyle.</p>
            <a className="button button-lime" href={whatsapp} target="_blank" rel="noreferrer">Contact Us Today <ArrowRight /></a>
          </motion.div>
        </section>

        <section className="section contact" id="contact">
          <motion.div className="contact-heading" {...reveal}>
            <div className="section-kicker">GET IN TOUCH</div>
            <h2>COME TRAIN <em>WITH US.</em></h2>
          </motion.div>
          <div className="contact-layout">
            <motion.div className="contact-details" {...reveal}>
              <div className="contact-card"><MapPin /><div><small>ADDRESS</small><strong>8-C Main, Near Faysal Bank<br />Block C, Faisal Town, Lahore, 54000</strong></div></div>
              <div className="contact-card"><Phone /><div><small>PHONE</small><a href="tel:+923164609209">0316 4609209</a></div></div>
              <div className="contact-card"><Mail /><div><small>WHATSAPP</small><a href={whatsapp} target="_blank" rel="noreferrer">Send us a message</a></div></div>
              <a className="directions" href={directions} target="_blank" rel="noreferrer">Get Directions <ArrowRight /></a>
            </motion.div>
            <motion.div className="map" {...reveal}>
              <iframe title="Map showing Be Legend Fitness Club, Faisal Town, Lahore" src="https://www.google.com/maps?q=Be%20Legend%20Fitness%20Club%208-C%20Main%20Block%20C%20Faisal%20Town%20Lahore&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </motion.div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-grid">
          <div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><Dumbbell /></span><span><strong>BE LEGEND</strong><small>FITNESS CLUB</small></span></a><p>A fitness-focused environment for strength, consistency and personal progress.</p></div>
          <div><h4>Explore</h4>{navLinks.slice(0,5).map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
          <div><h4>Contact</h4><a href="tel:+923164609209">0316 4609209</a><p>8-C Main, Block C<br />Faisal Town, Lahore</p></div>
          <div><h4>Follow</h4><p>Social profiles are not listed publicly here.</p><span className="social-placeholder"><Camera /> Social profile not verified</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Be Legend Fitness Club. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
      </footer>

      <AnimatePresence>
        {lightbox && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label="Image preview">
            <button onClick={() => setLightbox(null)} aria-label="Close preview"><X /></button>
            <motion.img src={lightbox} alt="Gym gallery preview" initial={{ scale: .92 }} animate={{ scale: 1 }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function useAppScrolled() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return scrolled
}

export default App
