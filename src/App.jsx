import { useState, useEffect, useRef } from 'react'

// ── Intersection observer hook for scroll animations ──────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ── 3D tilt card ──────────────────────────────────────────────────────────────
function TiltCard({ children, className = '' }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    setTilt({ x: dy * -8, y: dx * 8 })
  }
  const reset = () => setTilt({ x: 0, y: 0 })

  return (
    <div
      ref={ref}
      className={`card-3d ${className}`}
      style={{ transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </div>
  )
}

// ── Floating particles ────────────────────────────────────────────────────────
function Particles({ count = 18 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${40 + Math.random() * 50}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${3 + Math.random() * 4}s`,
    opacity: 0.2 + Math.random() * 0.5,
  }))
  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            '--delay': p.delay,
            '--duration': p.duration,
            opacity: p.opacity,
          }}
        />
      ))}
    </>
  )
}

// ── Rotating ring ornament ────────────────────────────────────────────────────
function RingOrnament({ size, className = '' }) {
  return (
    <div className={`absolute pointer-events-none ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" fill="none" className="ring-spin w-full h-full">
        <circle cx="50" cy="50" r="48" stroke="url(#ring-grad)" strokeWidth="0.5" strokeDasharray="4 6" />
        <circle cx="50" cy="2" r="2" fill="#c9a96e" />
        <circle cx="50" cy="98" r="2" fill="#c9a96e" />
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#c9a96e" stopOpacity="0" />
            <stop offset="50%" stopColor="#c9a96e" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#c9a96e" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <svg viewBox="0 0 100 100" fill="none" className="ring-spin-reverse w-full h-full absolute inset-0">
        <circle cx="50" cy="50" r="40" stroke="rgba(201,169,110,0.2)" strokeWidth="0.5" strokeDasharray="2 8" />
      </svg>
    </div>
  )
}

// ── Star rating ───────────────────────────────────────────────────────────────
function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-4 h-4 ${i <= rating ? 'star' : 'text-gray-600'}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Services', 'About', 'Gallery', 'Reviews', 'Contact']

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(13,11,15,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,169,110,0.1)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <div style={{ width: 36, height: 36, position: 'relative' }}>
            <svg viewBox="0 0 36 36" fill="none" style={{ width: 36, height: 36 }}>
              <circle cx="18" cy="18" r="17" stroke="#c9a96e" strokeWidth="0.8" />
              <circle cx="18" cy="18" r="11" stroke="#c9a96e" strokeWidth="0.4" strokeDasharray="2 3" />
              <text x="18" y="22" textAnchor="middle" fill="#c9a96e" fontSize="10" fontFamily="Fraunces, serif" fontWeight="600">S</text>
            </svg>
          </div>
          <div>
            <div className="font-display text-sm tracking-[0.2em] text-gold uppercase leading-none">Shades of U</div>
            <div className="font-body text-xs tracking-[0.15em] text-cream opacity-40 uppercase mt-0.5">Unisex Salon</div>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:09513556624" className="btn-outline text-xs py-2.5 px-5">
            Call Now
          </a>
        </div>

        <button className="md:hidden text-gold" onClick={() => setMenuOpen(!menuOpen)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            {menuOpen
              ? <><path d="M6 18L18 6M6 6l12 12" /></>
              : <><path d="M4 6h16M4 12h16M4 18h16" /></>
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-deep border-t border-gold/10 px-6 py-4 flex flex-col gap-5">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link text-sm" onClick={() => setMenuOpen(false)}>{l}</a>
          ))}
          <a href="tel:09513556624" className="btn-outline text-center text-xs">Call Now</a>
        </div>
      )}
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const onMove = (e) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const parallaxX = (mousePos.x - 0.5) * 30
  const parallaxY = (mousePos.y - 0.5) * 20

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background mesh */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 80% 80% at 20% 50%, rgba(184,115,51,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 80% 20%, rgba(201,169,110,0.06) 0%, transparent 50%), radial-gradient(ellipse 70% 70% at 50% 100%, rgba(100,60,20,0.1) 0%, transparent 60%)',
      }} />

      {/* Ambient orbs */}
      <div className="orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(184,115,51,0.15), transparent)', top: '-10%', left: '-10%', animationDelay: '0s' }} />
      <div className="orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(201,169,110,0.1), transparent)', bottom: '-5%', right: '-5%', animationDelay: '3s' }} />

      <Particles count={22} />

      {/* 3D rotating ring ornaments */}
      <RingOrnament size={600} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <RingOrnament size={300} className="top-16 right-24 opacity-30" />
      <RingOrnament size={200} className="bottom-24 left-16 opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left text */}
        <div style={{ animation: 'fade-up 1s ease 0.1s both' }}>
          <div className="rating-badge mb-8">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            4.89 · 923+ Reviews · Jayanagar, Bengaluru
          </div>

          <h1 className="font-display leading-[0.9] mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}>
            <span className="block text-cream opacity-90">Every</span>
            <span className="block gold-shimmer">Shade of</span>
            <span className="block text-cream opacity-90">You Has</span>
            <span className="block italic text-gold opacity-80" style={{ fontSize: '0.9em' }}>Beauty</span>
          </h1>

          <p className="font-body text-cream/60 text-lg leading-relaxed mb-10 max-w-md">
            A family-friendly oasis in the heart of Jayanagar. Expert haircuts, styling, skincare, nails, makeup & a beauty academy — your one-stop destination for a personalized beauty experience.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="btn-primary"><span>Book Appointment</span></button>
            <a href="tel:09513556624" className="btn-outline">095135 56624</a>
          </div>

          <div className="flex items-center gap-8 mt-12">
            {[['10+', 'Years of Excellence'], ['923+', 'Happy Reviews'], ['4.89', 'Star Rating']].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="font-display text-2xl text-gold">{num}</div>
                <div className="font-body text-xs text-cream/40 uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right imagery collage */}
        <div className="relative h-[560px] hidden md:block" style={{ animation: 'fade-up 1s ease 0.3s both' }}>
          {/* Main image */}
          <div
            className="hero-image-wrap absolute"
            style={{
              top: 20, right: 0, width: 300, height: 380,
              transform: `perspective(1000px) rotateY(${-parallaxX * 0.3}deg) rotateX(${parallaxY * 0.2}deg) translateX(${parallaxX * 0.5}px)`,
              transition: 'transform 0.1s ease-out',
            }}
          >
            <div className="rounded-sm overflow-hidden w-full h-full" style={{ border: '1px solid rgba(201,169,110,0.2)' }}>
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=760&fit=crop&auto=format"
                alt="Luxury salon interior with warm lighting"
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(0.85) brightness(0.9)' }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(13,11,15,0.6) 100%)' }} />
            </div>
            {/* Gold frame accent */}
            <div className="absolute -bottom-3 -right-3 w-full h-full rounded-sm pointer-events-none" style={{ border: '1px solid rgba(201,169,110,0.25)', zIndex: -1 }} />
          </div>

          {/* Secondary image */}
          <div
            className="hero-image-wrap-2 absolute"
            style={{
              bottom: 20, left: 0, width: 220, height: 280,
              transform: `perspective(1000px) rotateY(${parallaxX * 0.2}deg) rotateX(${-parallaxY * 0.15}deg) translateX(${-parallaxX * 0.3}px)`,
              transition: 'transform 0.1s ease-out',
            }}
          >
            <div className="rounded-sm overflow-hidden w-full h-full" style={{ border: '1px solid rgba(201,169,110,0.15)' }}>
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=440&h=560&fit=crop&auto=format"
                alt="Hair coloring and styling at the salon"
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(0.8) brightness(0.85)' }}
              />
            </div>
            <div className="absolute -top-3 -left-3 w-full h-full rounded-sm pointer-events-none" style={{ border: '1px solid rgba(201,169,110,0.15)', zIndex: -1 }} />
          </div>

          {/* Floating label card */}
          <div
            className="glass absolute rounded-sm px-4 py-3"
            style={{
              top: 60, left: 20, minWidth: 180,
              animation: 'float 6s ease-in-out infinite',
              transform: `translateX(${parallaxX * 0.2}px) translateY(${parallaxY * 0.1}px)`,
              border: '1px solid rgba(201,169,110,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              <span className="font-body text-xs text-gold font-medium">Spa-like Experience</span>
            </div>
            <div className="font-body text-cream/50 text-xs">Open until 8:00 PM</div>
          </div>

          {/* Floating service tag */}
          <div
            className="glass absolute rounded-sm px-4 py-3"
            style={{
              bottom: 120, right: -20, minWidth: 160,
              animation: 'floatReverse 7s ease-in-out infinite',
            }}
          >
            <div className="font-body text-xs text-cream/50 mb-1 uppercase tracking-wider">Rating</div>
            <div className="flex items-center gap-2">
              <Stars rating={5} />
              <span className="font-display text-gold text-sm">4.89</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="font-body text-xs text-cream uppercase tracking-widest">Scroll</div>
        <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, #c9a96e, transparent)' }} />
      </div>
    </section>
  )
}

// ── Services ──────────────────────────────────────────────────────────────────
const SERVICES = [
  { icon: '✂', title: 'Haircuts & Styling', desc: 'Precision cuts and expert styling for every hair type, tailored to your unique personality.', tag: 'Most Popular' },
  { icon: '🎨', title: 'Hair Colouring', desc: 'Balayage, highlights, global colour and creative toning — from natural to bold transformation.', tag: '' },
  { icon: '✨', title: 'Skincare & Facials', desc: 'Rejuvenating facials and advanced skin treatments to reveal your natural radiance.', tag: '' },
  { icon: '💅', title: 'Nails & Nail Art', desc: 'Classic manicures, pedicures, and intricate nail art designs for every occasion.', tag: '' },
  { icon: '💄', title: 'Makeup & Bridal', desc: 'Professional makeup artistry for every look — from everyday glam to bridal excellence.', tag: '' },
  { icon: '🎓', title: 'Beauty Academy', desc: 'Professional training programs in hair, makeup and beauty for aspiring artists.', tag: 'New' },
]

function Services() {
  const { ref, inView } = useInView()
  return (
    <section id="services" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,169,110,0.04) 0%, transparent 70%)' }} />

      <div ref={ref} className={`section-enter ${inView ? 'visible' : ''} max-w-7xl mx-auto px-6`}>
        <div className="text-center mb-16">
          <div className="divider mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-4">
            Our <span className="gold-shimmer">Services</span>
          </h2>
          <p className="font-body text-cream/50 text-lg max-w-md mx-auto">
            A complete spectrum of beauty and wellness — everything you need, all under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <TiltCard key={s.title}>
              <div
                className="service-card glass rounded-sm p-8 h-full"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {s.tag && (
                  <div className="inline-block mb-4 px-3 py-1 text-xs font-body uppercase tracking-widest rounded-full"
                    style={{ background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.3)', color: '#c9a96e' }}>
                    {s.tag}
                  </div>
                )}
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-display text-xl text-cream mb-3">{s.title}</h3>
                <p className="font-body text-cream/50 text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-gold text-xs font-body uppercase tracking-widest">
                  <span>Explore</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  const { ref, inView } = useInView()
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-surface" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 80% 50%, rgba(184,115,51,0.07) 0%, transparent 60%)' }} />

      <div ref={ref} className={`section-enter ${inView ? 'visible' : ''} relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center`}>
        {/* Image collage */}
        <div className="relative h-[500px]">
          <RingOrnament size={300} className="top-0 left-0 opacity-15" />

          <div className="absolute top-0 left-8 w-52 h-64 rounded-sm overflow-hidden" style={{ border: '1px solid rgba(201,169,110,0.2)', animation: 'float 9s ease-in-out infinite' }}>
            <img src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=416&h=512&fit=crop&auto=format" alt="Salon professional at work" className="w-full h-full object-cover" style={{ filter: 'saturate(0.8) brightness(0.88)' }} />
            <div className="absolute -bottom-3 -right-3 w-full h-full rounded-sm" style={{ border: '1px solid rgba(201,169,110,0.15)', zIndex: -1 }} />
          </div>

          <div className="absolute bottom-0 right-4 w-64 h-72 rounded-sm overflow-hidden" style={{ border: '1px solid rgba(201,169,110,0.2)', animation: 'floatReverse 11s ease-in-out infinite' }}>
            <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=512&h=576&fit=crop&auto=format" alt="Luxury salon styling session" className="w-full h-full object-cover" style={{ filter: 'saturate(0.8) brightness(0.88)' }} />
          </div>

          {/* Stats card */}
          <TiltCard className="absolute bottom-16 left-0">
            <div className="glass rounded-sm px-6 py-5" style={{ border: '1px solid rgba(201,169,110,0.2)' }}>
              <div className="font-display text-3xl text-gold mb-1">10+</div>
              <div className="font-body text-xs text-cream/50 uppercase tracking-widest">Years of Craft</div>
            </div>
          </TiltCard>
        </div>

        {/* Text */}
        <div>
          <div className="divider mb-6" />
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-6 leading-tight">
            More Than a Salon —<br />
            <span className="gold-shimmer italic">A Family Oasis</span>
          </h2>
          <p className="font-body text-cream/60 text-base leading-relaxed mb-5">
            Located in the heart of Jayanagar, Bengaluru, Shades of U is a spa-like sanctuary where style meets warmth. We believe every person — regardless of age, gender or style — deserves to feel beautifully themselves.
          </p>
          <p className="font-body text-cream/50 text-base leading-relaxed mb-8">
            From expert haircuts and vibrant colouring to rejuvenating skincare, nail artistry, professional makeup and even a certified beauty academy — we are your complete destination for a personalized and diverse beauty experience.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {['Hair & Styling', 'Skincare', 'Nail Art', 'Makeup', 'Hair Colouring', 'Beauty Academy'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                <span className="font-body text-cream/60 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.2)' }}>
              <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span className="font-body text-cream/60 text-xs">1013A, 26th Main Rd, 4th T Block East, Jayanagara 9th Block</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Gallery ───────────────────────────────────────────────────────────────────
const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=400&fit=crop&auto=format', alt: 'Hair styling transformation' },
  { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop&auto=format', alt: 'Facial treatment session' },
  { src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=400&fit=crop&auto=format', alt: 'Professional makeup application' },
  { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop&auto=format', alt: 'Nail art design close-up' },
  { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop&auto=format', alt: 'Hair colouring highlights session' },
  { src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=400&fit=crop&auto=format', alt: 'Salon interior ambiance' },
]

function Gallery() {
  const { ref, inView } = useInView()
  return (
    <section id="gallery" className="py-28 relative overflow-hidden">
      <div ref={ref} className={`section-enter ${inView ? 'visible' : ''} max-w-7xl mx-auto px-6`}>
        <div className="text-center mb-14">
          <div className="divider mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-4">
            Our <span className="gold-shimmer">Gallery</span>
          </h2>
          <p className="font-body text-cream/50 text-base">A glimpse into our world of beauty and transformation.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY.map((img, i) => (
            <TiltCard key={img.alt}>
              <div
                className="relative overflow-hidden rounded-sm group"
                style={{
                  height: i % 3 === 1 ? 280 : 220,
                  border: '1px solid rgba(201,169,110,0.1)',
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ filter: 'saturate(0.75) brightness(0.85)' }}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                  style={{ background: 'linear-gradient(to top, rgba(13,11,15,0.7), transparent)' }}
                >
                  <span className="font-body text-xs text-cream/80 uppercase tracking-wider">{img.alt}</span>
                </div>
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Reviews ───────────────────────────────────────────────────────────────────
const REVIEWS = [
  { name: 'Prateekshit Kulkarni', rating: 5, text: 'Service is good, well maintained ambiance and products are good too. Highly recommend for anyone looking for quality salon experience in Jayanagar.', source: 'Google' },
  { name: 'Avinash PM', rating: 5, text: 'Pricing is very nominal for the quality of service offered. You really get value for money here. The staff is professional and welcoming.', source: 'Google' },
  { name: 'Samriddhi Maria Toppo', rating: 5, text: 'As for the rest of the services, really enjoyed the experience. The ambiance is serene and spa-like. Will definitely be coming back!', source: 'Google' },
  { name: 'Justdial User', rating: 5, text: 'One of the best salons in Bengaluru. Every visit feels like a treat — skilled professionals and a relaxing environment make it stand out.', source: 'Justdial' },
]

function Reviews() {
  const { ref, inView } = useInView()
  return (
    <section id="reviews" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-surface" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(201,169,110,0.05) 0%, transparent 60%)' }} />

      <div ref={ref} className={`section-enter ${inView ? 'visible' : ''} relative z-10 max-w-7xl mx-auto px-6`}>
        <div className="text-center mb-14">
          <div className="divider mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-4">
            What Clients <span className="gold-shimmer">Say</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mt-3">
            <Stars rating={5} />
            <span className="font-body text-cream/60 text-sm">4.89 average from 923+ reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {REVIEWS.map((r, i) => (
            <TiltCard key={r.name}>
              <div className="review-card glass rounded-sm p-8 h-full" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-display text-lg font-bold text-gold"
                      style={{ background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.25)' }}
                    >
                      {r.name[0]}
                    </div>
                    <div>
                      <div className="font-body text-cream font-medium text-sm">{r.name}</div>
                      <div className="font-body text-cream/40 text-xs">{r.source}</div>
                    </div>
                  </div>
                  <Stars rating={r.rating} />
                </div>
                <p className="font-body text-cream/65 text-sm leading-relaxed">{r.text}</p>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Platform scores */}
        <div className="grid grid-cols-3 gap-4 mt-10">
          {[['Google', '4.89', '923+ reviews'], ['Justdial', '4.8', '923 votes'], ['Magicpin', '4.9', '4 votes']].map(([platform, score, votes]) => (
            <div key={platform} className="glass rounded-sm p-6 text-center">
              <div className="font-display text-2xl text-gold mb-1">{score}</div>
              <div className="font-body text-cream/70 text-sm font-medium mb-1">{platform}</div>
              <div className="font-body text-cream/35 text-xs">{votes}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  const { ref, inView } = useInView()
  const hours = [
    ['Monday – Friday', '9:00 AM – 8:00 PM'],
    ['Saturday', '9:00 AM – 8:00 PM'],
    ['Sunday', '10:00 AM – 7:00 PM'],
  ]
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(184,115,51,0.08) 0%, transparent 60%)' }} />
      <Particles count={12} />
      <RingOrnament size={500} className="bottom-0 right-0 opacity-10 translate-x-1/3 translate-y-1/3" />

      <div ref={ref} className={`section-enter ${inView ? 'visible' : ''} relative z-10 max-w-7xl mx-auto px-6`}>
        <div className="text-center mb-14">
          <div className="divider mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-4">
            Visit <span className="gold-shimmer">Us</span>
          </h2>
          <p className="font-body text-cream/50 text-base">We'd love to welcome you to your new beauty home.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact info */}
          <div className="space-y-6">
            <TiltCard>
              <div className="glass rounded-sm p-7" style={{ border: '1px solid rgba(201,169,110,0.15)' }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.2)' }}>
                    <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><circle cx="12" cy="11" r="3"/></svg>
                  </div>
                  <div>
                    <div className="font-body text-gold text-xs uppercase tracking-widest mb-1">Address</div>
                    <div className="font-body text-cream/75 text-sm leading-relaxed">
                      1st Floor, 1013 A, 26th Main Rd,<br />
                      Above Sri Lakshmi Jewellers,<br />
                      4th T Block East, Jayanagara 9th Block,<br />
                      Jayanagar, Bengaluru, Karnataka 560041
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>

            <div className="grid grid-cols-2 gap-5">
              <TiltCard>
                <div className="glass rounded-sm p-6">
                  <div className="font-body text-gold text-xs uppercase tracking-widest mb-2">Phone</div>
                  <a href="tel:09513556624" className="font-display text-cream text-lg hover:text-gold transition-colors">095135 56624</a>
                </div>
              </TiltCard>
              <TiltCard>
                <div className="glass rounded-sm p-6">
                  <div className="font-body text-gold text-xs uppercase tracking-widest mb-2">Status</div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 8px #4ade80' }} />
                    <span className="font-body text-cream text-sm">Open Now</span>
                  </div>
                  <div className="font-body text-cream/40 text-xs mt-1">Closes at 8:00 PM</div>
                </div>
              </TiltCard>
            </div>

            <TiltCard>
              <div className="glass rounded-sm p-7">
                <div className="font-body text-gold text-xs uppercase tracking-widest mb-4">Hours</div>
                <div className="space-y-3">
                  {hours.map(([day, time]) => (
                    <div key={day} className="flex items-center justify-between">
                      <span className="font-body text-cream/60 text-sm">{day}</span>
                      <span className="font-body text-cream text-sm">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </div>

          {/* CTA card */}
          <div>
            <TiltCard>
              <div className="glass rounded-sm p-10 text-center" style={{ border: '1px solid rgba(201,169,110,0.2)', background: 'linear-gradient(135deg, rgba(201,169,110,0.04) 0%, rgba(13,11,15,0.5) 100%)' }}>
                <RingOrnament size={200} className="top-0 left-0 -translate-x-1/4 -translate-y-1/4 opacity-20" />
                <div className="font-display text-4xl text-gold mb-2" style={{ animation: 'float 7s ease-in-out infinite' }}>✦</div>
                <h3 className="font-display text-3xl text-cream mb-4">
                  Ready for Your <span className="italic text-gold">Glow-Up?</span>
                </h3>
                <p className="font-body text-cream/55 text-sm leading-relaxed mb-8">
                  Book your appointment today and step into Shades of U — where every shade of you has beauty.
                </p>
                <button className="btn-primary w-full text-center mb-4"><span>Book Appointment</span></button>
                <a href="tel:09513556624" className="btn-outline block w-full text-center">Call 095135 56624</a>

                <div className="mt-8 pt-6" style={{ borderTop: '1px solid rgba(201,169,110,0.1)' }}>
                  <div className="flex justify-center items-center gap-2 mb-2">
                    <Stars rating={5} />
                    <span className="font-body text-cream/60 text-sm">4.89 rating</span>
                  </div>
                  <div className="font-body text-cream/35 text-xs">Based on 923+ verified reviews</div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-12 relative" style={{ borderTop: '1px solid rgba(201,169,110,0.1)' }}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-display text-gold text-lg tracking-[0.2em] uppercase mb-1">Shades of U</div>
          <div className="font-body text-cream/35 text-xs">Every shade of you has beauty.</div>
        </div>
        <div className="flex gap-8">
          {['Services', 'About', 'Gallery', 'Reviews', 'Contact'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="font-body text-cream/40 text-xs hover:text-gold transition-colors uppercase tracking-widest">{l}</a>
          ))}
        </div>
        <div className="font-body text-cream/25 text-xs text-center md:text-right">
          © 2024 Shades of U · Unisex Salon<br />
          Jayanagar, Bengaluru 560041
        </div>
      </div>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-deep text-cream min-h-screen">
      <Nav />
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  )
}
