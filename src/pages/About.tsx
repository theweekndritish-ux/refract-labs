import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ExploreServicesButton from '../components/ExploreServicesButton';
import Navbar from '../components/Navbar';
import VerticalTabs from '../components/ui/vertical-tabs';
import ConfettiBackground from '../components/ui/confetti-background';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import useSmoothScroll from '../hooks/useSmoothScroll';
import { CAPABILITIES_HASH, scrollToCapabilitiesSection } from '../lib/capabilities-navigation';

gsap.registerPlugin(ScrollTrigger);





const About = () => {
  useSmoothScroll();
  const location = useLocation();
  const heroRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const capabilitiesRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Small delay to ensure DOM is fully ready
    const timeout = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Hero animation
        const heroH1 = heroRef.current?.querySelector('h1');
        const heroP = heroRef.current?.querySelector('p');

        if (heroH1) {
          gsap.set(heroH1, { opacity: 1 });
          gsap.fromTo(heroH1,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.1 }
          );
        }
        if (heroP) {
          gsap.set(heroP, { opacity: 1 });
          gsap.fromTo(heroP,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.3 }
          );
        }

        // Quote animation - ensure visibility
        if (quoteRef.current) {
          gsap.set(quoteRef.current, { opacity: 1 });
          gsap.fromTo(quoteRef.current,
            { y: 60, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 1, ease: 'power3.out',
              scrollTrigger: { trigger: quoteRef.current, start: 'top 85%' }
            }
          );
        }

        // Capabilities animation - ensure visibility
        if (capabilitiesRef.current) {
          gsap.set(capabilitiesRef.current, { opacity: 1 });
          gsap.fromTo(capabilitiesRef.current,
            { y: 40, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
              scrollTrigger: { trigger: capabilitiesRef.current, start: 'top 85%' }
            }
          );
        }

        // Refresh ScrollTrigger after all animations are set up
        ScrollTrigger.refresh();
      });

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  const scrollToCapabilities = () => {
    scrollToCapabilitiesSection(capabilitiesRef.current);
  };

  useEffect(() => {
    if (location.hash !== CAPABILITIES_HASH) return;

    const timers = [150, 350, 700].map((delay) =>
      window.setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToCapabilities();
      }, delay)
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [location.hash, isMobile]);

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#080808', position: 'relative', overflow: 'hidden' }}>
      <SEO
        title="About Ritish Sharma"
        description="Meet Ritish Sharma — a Full Stack Software Engineer with 2+ years of experience building AI-powered SaaS applications with Vue.js, React, TypeScript, Java/Spring Boot and Node.js."
        keywords="Ritish Sharma, full stack engineer, AI GenAI developer, Vue.js developer, React developer, Spring Boot, Node.js"
        url="/about"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'About', url: '/about' },
        ]}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': 'https://refractlabs.com/about#webpage',
          url: 'https://refractlabs.com/about',
          name: 'About Ritish Sharma',
          isPartOf: { '@id': 'https://refractlabs.com/#website' },
          about: { '@id': 'https://refractlabs.com/#organization' },
          inLanguage: 'en-US',
        }}
      />
      {/* Confetti Background */}
      <ConfettiBackground />

      <Navbar />

      {/* Hero Section */}
      <div
        ref={heroRef}
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: isMobile ? '120px 24px 60px' : '140px 80px 80px',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
        }}
      >
        <h1 style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: isMobile ? '32px' : '56px',
          fontWeight: 700,
          color: 'white',
          fontStyle: 'italic',
          lineHeight: 1.2,
          maxWidth: '600px',
          margin: 0,
        }}>
          Building AI-powered<br />digital products
        </h1>
        <p style={{
          fontSize: isMobile ? '14px' : '16px',
          color: '#888',
          marginTop: '20px',
          maxWidth: '500px',
          lineHeight: 1.7,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}>
          Full Stack Software Engineer with 2+ years of experience across Vue.js, React, TypeScript, Java/Spring Boot and Node.js.
        </p>
        {/* CTAs */}
        <div style={{ display: 'flex', gap: '20px', marginTop: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/contact" onClick={() => window.scrollTo(0, 0)}><button className="hero-cta-btn">Contact</button></Link>
          <ExploreServicesButton />
        </div>
      </div>

      {/* About Me Section */}
      <section style={{ padding: isMobile ? '36px 20px 20px' : '72px 80px 32px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '28px' : '40px' }}>
            <span style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#c2622a', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '12px' }}>Who I Am</span>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: isMobile ? '28px' : '42px', fontWeight: 700, color: 'white', margin: 0 }}>About Me</h2>
            <p style={{ fontSize: isMobile ? '14px' : '16px', color: '#888', maxWidth: '500px', margin: '12px auto 0', lineHeight: 1.7 }}>
              Ritish Sharma — Full Stack Software Engineer
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '0.85fr 1.15fr', gap: isMobile ? '18px' : '26px', alignItems: 'stretch' }}>
            <div style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '24px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'radial-gradient(circle at 30% 20%, rgba(194,98,42,0.22), transparent 55%), #101012',
              minHeight: isMobile ? '280px' : '420px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '36px',
            }}>
              <img src="/ritish-sharma.png" alt="Ritish Sharma" style={{ width: 'auto', maxWidth: '100%', maxHeight: isMobile ? '260px' : '390px', objectFit: 'contain', objectPosition: 'bottom center', display: 'block' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.72) 100%)' }} />
              <div style={{ position: 'absolute', left: '24px', bottom: '22px', right: '24px' }}>
                <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: 700, color: 'white', margin: 0 }}>Ritish Sharma</p>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#c2622a', letterSpacing: '0.18em', textTransform: 'uppercase', margin: '6px 0 0' }}>Full Stack Software Engineer</p>
              </div>
            </div>

            <div style={{ borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)', background: '#111113', padding: isMobile ? '24px' : '36px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={{ fontSize: isMobile ? '14px' : '15px', lineHeight: 1.9, color: '#b5b5b5', margin: 0 }}>
                Full Stack Software Engineer with <span style={{ color: 'white', fontWeight: 600 }}>2+ years</span> of experience building <span style={{ color: 'white', fontWeight: 600 }}>AI-powered SaaS applications</span> using Vue.js, React, TypeScript, Java/Spring Boot and Node.js. I integrate LLMs like OpenAI GPT-4, Claude, Gemini, ElevenLabs, RunwayML and Fal AI, build Stripe billing and REST APIs, and ship responsive, high-performance interfaces.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginTop: '24px' }}>
                {[
                  { label: 'Experience', value: '2+ Years' },
                  { label: 'Education', value: 'B.E. CSE · CGPA 9.4' },
                  { label: 'Location', value: 'Noida, India' },
                  { label: 'Focus', value: 'AI / GenAI + Full Stack' },
                ].map((item) => (
                  <div key={item.label} style={{ borderRadius: '14px', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)', padding: '14px 16px' }}>
                    <p style={{ fontSize: '10px', fontWeight: 600, color: '#777', letterSpacing: '0.18em', textTransform: 'uppercase', margin: 0 }}>{item.label}</p>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: 'white', margin: '6px 0 0' }}>{item.value}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '22px' }}>
                {['Vue.js 3', 'React', 'TypeScript', 'Java', 'Spring Boot', 'Node.js', 'OpenAI', 'MySQL', 'Docker'].map((skill) => (
                  <span key={skill} style={{ borderRadius: '999px', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', padding: '6px 12px', fontSize: '12px', color: '#d1d5db' }}>{skill}</span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', marginTop: '26px' }}>
                <Link to="/contact" onClick={() => window.scrollTo(0, 0)}><button className="hero-cta-btn" style={{ padding: '12px 24px', fontSize: '14px' }}>Contact</button></Link>
                <Link to="/skills" onClick={() => window.scrollTo(0, 0)} style={{ fontSize: '14px', fontWeight: 600, color: 'white', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.25)', paddingBottom: '2px' }}>View Skills →</Link>
                <a href="https://linkedin.com/in/ritish-sharma-qstn" target="_blank" rel="noreferrer" style={{ fontSize: '13px', color: '#9ca3af', textDecoration: 'none' }}>LinkedIn ↗</a>
                <a href="https://github.com/ritishsharma69" target="_blank" rel="noreferrer" style={{ fontSize: '13px', color: '#9ca3af', textDecoration: 'none' }}>GitHub ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <div
        ref={quoteRef}
        style={{
          padding: isMobile ? '36px 24px 28px' : '64px 80px 40px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <h2 style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: isMobile ? '24px' : '48px',
          fontWeight: 600,
          color: 'white',
          fontStyle: 'italic',
          lineHeight: 1.3,
          maxWidth: '900px',
          margin: '0 auto',
        }}>
          2+ Years Building AI-Powered SaaS Applications... Turning Complex Requirements Into Fast, Reliable, User-Focused Products
        </h2>
      </div>

      {/* Core Capabilities - Vertical Tabs */}
      <div id="capabilities" ref={capabilitiesRef} style={{ position: 'relative', zIndex: 1 }}>
        <VerticalTabs />
      </div>

      {/* CTA Section */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <CTASection />
      </div>

      {/* Footer */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Footer />
      </div>
    </div>
  );
};

export default About;

