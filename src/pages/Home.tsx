import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import LogoMarquee from '../components/LogoMarquee';
import Services from '../components/Services';
import SelectedWork from '../components/SelectedWork';
import ImpactAtScale from '../components/ImpactAtScale';
import BuildEnvironment from '../components/BuildEnvironment';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import useSmoothScroll from '../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

// Tells the browser to skip layout/paint for off-screen sections until
// they're near the viewport. Massive scroll perf win with zero visual change.
// `containIntrinsicSize` reserves a placeholder size so scrollbars don't jump.
const DEFER_STYLE = {
  contentVisibility: 'auto',
  containIntrinsicSize: '1px 800px',
} as React.CSSProperties;

const Home = () => {
  useSmoothScroll();

  // Refresh ScrollTrigger after component mounts to ensure proper calculations
  useEffect(() => {
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div style={{ width: '100%', minHeight: '100vh' }}>
      <SEO
        title="Ritish Sharma"
        description="Ritish Sharma is a Full Stack Software Engineer with 2+ years of experience building AI-powered SaaS applications with Vue.js, React, TypeScript, Java/Spring Boot and Node.js."
        keywords="Ritish Sharma, full stack software engineer, AI GenAI applications, Vue.js, React, TypeScript, Spring Boot, Node.js, portfolio, Refract Labs"
        url="/"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': 'https://refractlabs.com/#webpage',
            url: 'https://refractlabs.com/',
            name: 'Ritish Sharma — Full Stack Software Engineer | AI / GenAI Applications',
            isPartOf: { '@id': 'https://refractlabs.com/#website' },
            about: { '@id': 'https://refractlabs.com/#organization' },
            primaryImageOfPage: 'https://refractlabs.com/og-image.png',
            inLanguage: 'en-US',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Full-Stack Development',
            provider: { '@id': 'https://refractlabs.com/#organization' },
            areaServed: 'Worldwide',
            description: 'End-to-end web applications with Vue.js, React, TypeScript, Spring Boot and Node.js.',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'AI / GenAI Integration',
            provider: { '@id': 'https://refractlabs.com/#organization' },
            areaServed: 'Worldwide',
            description: 'LLM integrations with OpenAI, Claude, Gemini, ElevenLabs, RunwayML and Fal AI with retry and fallback logic.',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Backend & APIs',
            provider: { '@id': 'https://refractlabs.com/#organization' },
            areaServed: 'Worldwide',
            description: 'Spring Boot and Node.js REST APIs, microservices, Stripe billing, JWT/OAuth and webhooks.',
          },
        ]}
      />
      <Navbar />

      {/* Hero Section with Logo Marquee at bottom */}
      <div style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: '#080808',
      }}>
        <Hero />
        <LogoMarquee />
      </div>

      <div style={DEFER_STYLE}><Services /></div>
      <div style={DEFER_STYLE}><SelectedWork /></div>
      <div style={DEFER_STYLE}><ImpactAtScale /></div>
      <div style={DEFER_STYLE}><BuildEnvironment /></div>
      <div style={DEFER_STYLE}><CTASection /></div>
      <Footer />
    </div>
  );
};

export default Home;

