import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Shield, Sparkles, ChevronRight, Cpu, Layers, CornerDownRight, Leaf, Sprout } from 'lucide-react';
import RadarPreloader from './components/RadarPreloader';
import SeedGrowthCanvas from './components/SeedGrowthCanvas';
import DashboardSection from './components/DashboardSection';
import './App.css';

function App() {
  const [isPreloaded, setIsPreloaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const timelineRef = useRef(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (!isPreloaded) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Track scroll timeline progress
    const handleScroll = () => {
      const timeline = timelineRef.current;
      if (!timeline) return;

      const rect = timeline.getBoundingClientRect();
      const containerHeight = timeline.offsetHeight - window.innerHeight;
      const scrolledPast = -rect.top;
      
      const progress = Math.min(1, Math.max(0, scrolledPast / containerHeight));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculate

    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, [isPreloaded]);

  return (
    <>
      {/* 1. Preloader scanner */}
      {!isPreloaded && <RadarPreloader onComplete={() => setIsPreloaded(true)} />}

      {isPreloaded && (
        <div style={{ background: '#0a0908', position: 'relative' }}>
          
          {/* Decorative grid & scanline filters */}
          <div className="grid-overlay" />
          <div className="scanlines" />

          {/* 2. Floating Navbar */}
          <header
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              zIndex: 100,
              padding: '24px 40px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'linear-gradient(to bottom, rgba(10, 9, 8, 0.8) 0%, transparent 100%)',
              backdropFilter: 'blur(5px)',
            }}
          >
            {/* Logo Emblem */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  border: '1px solid var(--accent-orange)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 10px rgba(255, 77, 23, 0.3)',
                }}
              >
                <Leaf size={16} color="var(--accent-orange)" />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: '900',
                  fontSize: '16px',
                  letterSpacing: '3px',
                  color: '#fff',
                }}
              >
                SMT <span style={{ color: 'var(--accent-orange)' }}>AGRO</span>
              </span>
            </div>

            {/* Navigation links */}
            <nav
              style={{
                display: 'flex',
                gap: '30px',
                fontFamily: 'var(--font-display)',
                fontSize: '11px',
                letterSpacing: '2px',
              }}
            >
              {['Shop', 'Product', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-outline"
                  style={{
                    textDecoration: 'none',
                    color: 'var(--text-secondary)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {item.toUpperCase()}
                </a>
              ))}
            </nav>
          </header>

          {/* 3. Scroll Pinned Animation Container */}
          <div
            ref={timelineRef}
            style={{
              position: 'relative',
              width: '100%',
              height: '350vh', // High scroll range for animation details
            }}
          >
            {/* Pinned Viewport */}
            <div
              style={{
                position: 'sticky',
                top: 0,
                width: '100%',
                height: '100vh',
                overflow: 'hidden',
              }}
            >
              {/* Canvas Player */}
              <SeedGrowthCanvas scrollProgress={scrollProgress} />

              {/* Floating Hero title on start */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 4,
                  pointerEvents: 'none',
                  opacity: Math.max(0, 1 - scrollProgress * 6), // Fade out quickly as user scrolls
                  transition: 'opacity 0.3s ease',
                  textAlign: 'center',
                  padding: '0 20px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '14px',
                    letterSpacing: '8px',
                    color: 'var(--accent-orange)',
                    textShadow: '0 0 10px rgba(255, 77, 23, 0.4)',
                    marginBottom: '15px',
                    textTransform: 'uppercase',
                  }}
                >
                  AGRICULTURE RE-ENGINEERED
                </div>
                <h1
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(32px, 8vw, 76px)',
                    fontWeight: '900',
                    margin: '0',
                    lineHeight: '1.1',
                    letterSpacing: '2px',
                    color: '#fff',
                    textShadow: '0 4px 20px rgba(0, 0, 0, 0.8)',
                  }}
                >
                  SMT AGRO
                </h1>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(14px, 2vw, 18px)',
                    color: 'var(--text-secondary)',
                    marginTop: '20px',
                    maxWidth: '600px',
                    lineHeight: '1.6',
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
                  }}
                >
                  Unveiling the germination sequence of premium crop strains.
                  Scroll down to initialize the seed sequence deployment.
                </div>

                {/* Animated pointer indicator */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '60px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '9px',
                      letterSpacing: '3px',
                      color: 'rgba(255, 255, 255, 0.4)',
                    }}
                  >
                    DEPLOY SEQUENCE
                  </div>
                  <div
                    style={{
                      width: '2px',
                      height: '40px',
                      background: 'linear-gradient(to bottom, var(--accent-orange), transparent)',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '6px',
                        height: '6px',
                        background: 'var(--accent-orange)',
                        borderRadius: '50%',
                        animation: 'sweep 1.5s infinite',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Scroll progress gauge bar at bottom of sticky viewport */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: `${scrollProgress * 100}%`,
                  height: '3px',
                  background: 'var(--accent-orange)',
                  boxShadow: '0 0 10px var(--accent-orange)',
                  zIndex: 5,
                }}
              />
            </div>
          </div>

          {/* 4. Workflow Section (WhatsApp Sketches representation) */}
          <section
            id="product"
            style={{
              width: '100%',
              padding: '120px 40px',
              background: '#0a0908',
              borderTop: '1px solid rgba(255, 77, 23, 0.1)',
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div style={{ maxWidth: '1200px', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '11px', letterSpacing: '4px', color: 'var(--accent-orange)', marginBottom: '10px' }}>
                    THE WORKFLOW
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: '900', margin: '0' }}>
                    GERMINATION PIPELINE
                  </h2>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '11px', color: 'var(--text-secondary)' }}>
                  STAGE STATUS: [ 05 / 05 COMPLETE ]
                </div>
              </div>

              {/* Cards Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '24px',
                }}
              >
                {[
                  {
                    num: "01",
                    title: "ORBITAL DESCEND",
                    desc: "Precision deployment of genetically optimized agricultural seed pods into targeted cultivation grids.",
                    icon: <Layers size={18} color="var(--accent-orange)" />,
                  },
                  {
                    num: "02",
                    title: "KINETIC IMPACT",
                    desc: "High velocity soil impact. The pod penetrates the crust, establishing immediate subterranean moisture grids.",
                    icon: <CornerDownRight size={18} color="var(--accent-orange)" />,
                  },
                  {
                    num: "03",
                    title: "ROOT INTEGRITY",
                    desc: "White primary root extensions grow horizontally, forming highly efficient nutrient pathways.",
                    icon: <Sprout size={18} color="var(--accent-orange)" />,
                  },
                  {
                    num: "04",
                    title: "STEM EMERGENCE",
                    desc: "Initial cotyledons breach the surface layer, initiating light-harvesting solar tracking telemetry.",
                    icon: <Leaf size={18} color="var(--accent-orange)" />,
                  },
                  {
                    num: "05",
                    title: "VEGETATIVE RISE",
                    desc: "Rapid leaf multiplication and branch expansion to maximize sunlight capture by 300%.",
                    icon: <Sparkles size={18} color="var(--accent-orange)" />,
                  },
                  {
                    num: "06",
                    title: "ECOSYSTEM CLIMAX",
                    desc: "Soil restoration and lush forest biodiversity established. Ready for autonomous harvesting.",
                    icon: <Shield size={18} color="var(--accent-orange)" />,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="telemetry-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '15px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '24px', fontWeight: '900', fontFamily: 'var(--font-display)', color: 'rgba(255, 255, 255, 0.1)' }}>
                        {item.num}
                      </span>
                      {item.icon}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 'bold', letterSpacing: '1.5px' }}>
                      {item.title}
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Live Telemetry Dashboard */}
          <DashboardSection />

          {/* 6. Product Showcase Section */}
          <section
            id="shop"
            style={{
              width: '100%',
              padding: '120px 40px',
              background: '#0c0a09',
              borderTop: '1px solid rgba(255, 77, 23, 0.1)',
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div style={{ maxWidth: '1200px', width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '11px', letterSpacing: '4px', color: 'var(--accent-orange)', marginBottom: '10px' }}>
                  SMT LAB CATALOGUE
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: '900', margin: '0' }}>
                  AVAILABLE STRAINS & HARDWARE
                </h2>
              </div>

              {/* Products Catalog Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '30px',
                }}
              >
                {[
                  {
                    title: "GOLDEN SEED-POD v2.1",
                    type: "GENETIC STRAIN",
                    desc: "Optimal germination index under low precipitation levels. Features custom drought-survival DNA sequence.",
                    price: "₹850 / Unit",
                    badge: "POPULAR",
                  },
                  {
                    title: "ROOT CATALYST POWDER",
                    type: "BIO-NUTRIENT",
                    desc: "Increases primary and lateral root length expansion rate by 250%. Reduces initial rooting cycle to 4 days.",
                    price: "₹1,200 / Kg",
                    badge: "ACCELERATOR",
                  },
                  {
                    title: "PRECISION UAV MONITOR",
                    type: "HARDWARE ENGINE",
                    desc: "Equipped with NDVI spectral cameras, automatic sprinkler deployment sensors, and auto-patrol telemetry.",
                    price: "₹45,000 / Pod",
                    badge: "HARDWARE",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="telemetry-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: '320px',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <span style={{ fontSize: '10px', background: 'rgba(255, 77, 23, 0.1)', color: 'var(--accent-orange)', padding: '2px 8px', borderRadius: '2px', fontFamily: 'var(--font-display)', letterSpacing: '1px' }}>
                          {item.type}
                        </span>
                        <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-display)' }}>
                          {item.badge}
                        </span>
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 'bold', margin: '0 0 10px', color: '#fff' }}>
                        {item.title}
                      </h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6', margin: '0 0 20px' }}>
                        {item.desc}
                      </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 'bold', color: 'var(--accent-orange)' }}>
                        {item.price}
                      </div>
                      <button className="glow-btn" style={{ padding: '8px 18px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        BUY <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Large Cinematic Call To Action */}
          <section
            id="about"
            style={{
              width: '100%',
              padding: '160px 40px',
              background: 'linear-gradient(to bottom, #0c0a09 0%, #060505 100%)',
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              borderTop: '1px solid rgba(255, 77, 23, 0.05)',
            }}
          >
            <div style={{ maxWidth: '800px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--accent-orange)',
                  fontSize: '12px',
                  letterSpacing: '6px',
                  marginBottom: '20px',
                }}
              >
                JOIN THE AGRICULTURAL REVOLUTION
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(28px, 5vw, 48px)',
                  fontWeight: '900',
                  lineHeight: '1.2',
                  marginBottom: '30px',
                  color: '#fff',
                }}
              >
                BUILD THE BEST BIO-SYSTEM FOR BHARAT.
              </h2>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: '1.7',
                  fontSize: '16px',
                  marginBottom: '40px',
                  fontWeight: '300',
                }}
              >
                SMT Agro is establishing high-efficiency precision farming grids.
                Whether you need high-yield seed strains, biological growth accelerators,
                or automated micro-climate mapping, we provide the ultimate solution.
              </p>
              <button className="glow-btn" style={{ padding: '16px 40px', fontSize: '13px' }}>
                ENTER SMT SHOP
              </button>
            </div>
          </section>

          {/* 8. Cinematic Footer */}
          <footer
            id="contact"
            style={{
              width: '100%',
              background: '#050404',
              padding: '80px 40px 40px',
              borderTop: '1px solid rgba(255, 77, 23, 0.1)',
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: 'var(--text-secondary)',
              fontSize: '12px',
            }}
          >
            <div style={{ maxWidth: '1200px', width: '100%', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px', paddingBottom: '60px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              
              {/* Brand description */}
              <div style={{ maxWidth: '300px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <Leaf size={16} color="var(--accent-orange)" />
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: '900', fontSize: '15px', color: '#fff', letterSpacing: '2px' }}>
                    SMT <span style={{ color: 'var(--accent-orange)' }}>AGRO</span>
                  </span>
                </div>
                <p style={{ lineHeight: '1.6' }}>
                  Developing resilient seed systems and drone telemetry networks to defend and nurture crop health across Bharat.
                </p>
              </div>

              {/* Coordinates / Headquarters */}
              <div>
                <div style={{ fontFamily: 'var(--font-display)', color: '#fff', letterSpacing: '2px', marginBottom: '15px' }}>
                  GRID POSITION
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div>REGIONAL HEADQUARTERS: GURUGRAM, BHARAT</div>
                  <div>LAT/LONG: <span style={{ color: 'var(--accent-orange)' }}>28.4595° N, 77.0266° E</span></div>
                  <div>EMAIL: <span style={{ color: '#fff' }}>telemetry@smtagro.in</span></div>
                </div>
              </div>

              {/* Links columns */}
              <div>
                <div style={{ fontFamily: 'var(--font-display)', color: '#fff', letterSpacing: '2px', marginBottom: '15px' }}>
                  SYSTEM NAV
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a href="#product" style={{ color: 'inherit', textDecoration: 'none' }}>GERMINATION PIPELINE</a>
                  <a href="#shop" style={{ color: 'inherit', textDecoration: 'none' }}>SMT CATALOGUE</a>
                  <a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>PRECISION GRID</a>
                </div>
              </div>
            </div>

            {/* Copyright watermark */}
            <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '40px', color: 'rgba(255,255,255,0.2)' }}>
              <div>
                © {new Date().getFullYear()} SMT AGRO TECH. ALL RIGHTS RESERVED.
              </div>
              <div style={{ display: 'flex', gap: '20px' }}>
                <span className="text-outline">SYSTEM: ACTIVE</span>
                <span className="text-outline">ENCRYPTION: SHIELD v2.4</span>
              </div>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}

export default App;
