import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import useSmoothScroll from '../hooks/useSmoothScroll';
import { fetchResume, subscribeToContentUpdates, type ResumeContent } from '../lib/content-store';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  useSmoothScroll();
  const rootRef = useRef<HTMLDivElement>(null);
  const [resume, setResume] = useState<ResumeContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = () => {
      fetchResume()
        .then((data) => {
          setResume(data);
          setError('');
        })
        .catch(() => setError('Unable to load skills right now. Please try again later.'))
        .finally(() => setIsLoading(false));
    };
    load();
    return subscribeToContentUpdates(load);
  }, []);

  useEffect(() => {
    if (!resume) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-fade',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.skills-content', start: 'top 85%', once: true },
        },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [resume]);

  const skillGroups = resume?.skillGroups ?? [];
  const experience = resume?.experience ?? [];
  const education = resume?.education ?? { school: '', location: '', period: '', degree: '', detail: '' };
  const certifications = resume?.certifications ?? [];
  const languages = resume?.languages ?? [];

  return (
    <div ref={rootRef} className="skills-page min-h-screen w-full bg-[#080808] text-white">
      <style>{`
        .skills-page .px-6 { padding-left: 24px; padding-right: 24px; }
        .skills-page .pt-36 { padding-top: 144px; }
        .skills-page .pb-16 { padding-bottom: 64px; }
        .skills-page .pb-20 { padding-bottom: 80px; }
        .skills-page .pb-24 { padding-bottom: 96px; }
        .skills-page .p-6 { padding: 24px; }
        .skills-page .px-3 { padding-left: 12px; padding-right: 12px; }
        .skills-page .py-1\\.5 { padding-top: 6px; padding-bottom: 6px; }
        .skills-page .mx-auto { margin-left: auto; margin-right: auto; }
        .skills-page .mt-1 { margin-top: 4px; }
        .skills-page .mt-2\\.5 { margin-top: 10px; }
        .skills-page .mt-3 { margin-top: 12px; }
        .skills-page .mt-4 { margin-top: 16px; }
        .skills-page .mt-5 { margin-top: 20px; }
        .skills-page .mt-8 { margin-top: 32px; }
        .skills-page .mb-8 { margin-bottom: 32px; }
        .skills-page .space-y-3 > :not([hidden]) ~ :not([hidden]) { margin-top: 12px; }
        .skills-page .space-y-6 > :not([hidden]) ~ :not([hidden]) { margin-top: 24px; }
        @media (min-width: 768px) {
          .skills-page .md\\:px-20 { padding-left: 80px; padding-right: 80px; }
          .skills-page .md\\:pt-44 { padding-top: 176px; }
          .skills-page .md\\:p-8 { padding: 32px; }
        }
      `}</style>
      <SEO
        title="Skills & Experience"
        description="Technical skills, work experience and education of Ritish Sharma — Full Stack Software Engineer building AI-powered SaaS applications with Vue.js, React, TypeScript, Spring Boot and Node.js."
        keywords="Ritish Sharma skills, full stack engineer, Vue.js, React, TypeScript, Java, Spring Boot, Node.js, AI GenAI, OpenAI, Claude, Gemini, MySQL, MongoDB, Docker, Jenkins"
        url="/skills"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Skills', url: '/skills' },
        ]}
      />
      <Navbar />
      <section className="relative overflow-hidden px-6 pb-16 pt-36 md:px-20 md:pt-44">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_900px_500px_at_50%_20%,rgba(194,98,42,0.18),transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c2622a]">Skills &amp; Experience</span>
          <h1 className="mt-4 font-['Space_Grotesk'] text-4xl font-bold italic leading-tight md:text-6xl">Skills &amp; Experience</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Full Stack Software Engineer | AI / GenAI Applications — 2+ years building AI-powered SaaS applications with
            Vue.js, React, TypeScript, Java/Spring Boot and Node.js.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" onClick={() => window.scrollTo(0, 0)}><button className="hero-cta-btn">Contact</button></Link>
            <Link to="/works" onClick={() => window.scrollTo(0, 0)} className="inline-flex items-center text-sm font-medium text-white/80 transition-colors hover:text-white">View Projects →</Link>
          </div>
        </div>
      </section>

      {isLoading && !resume && (
        <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: 14, padding: '0 24px 40px' }}>Loading skills...</div>
      )}
      {error && !resume && (
        <div style={{ textAlign: 'center', color: '#ef4444', fontSize: 14, padding: '0 24px 40px' }}>{error}</div>
      )}

      {resume && (<>
      <section className="skills-content px-6 pb-20 md:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c2622a]">Toolkit</span>
            <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold md:text-4xl">Technical Skills</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.title} className="skills-fade rounded-2xl border border-white/[0.07] bg-[#111113] p-6 transition-colors hover:border-[#c2622a]/40">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-white">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-gray-300">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c2622a]">Career</span>
            <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold md:text-4xl">Experience</h2>
          </div>
          <div className="space-y-6">
            {experience.map((job) => (
              <div key={job.company} className="skills-fade rounded-2xl border border-white/[0.07] bg-[#111113] p-6 md:p-8">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-white">{job.role}</h3>
                    <p className="mt-1 text-sm text-[#e07030]">{job.company} · {job.location}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium uppercase tracking-[0.15em] text-gray-500">{job.period}</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-gray-400">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c2622a]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-20">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <div className="skills-fade rounded-2xl border border-white/[0.07] bg-[#111113] p-6 md:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c2622a]">Education</span>
            <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-semibold text-white">{education.school}</h3>
            <p className="mt-1 text-sm text-gray-500">{education.location} · {education.period}</p>
            <p className="mt-4 text-sm leading-7 text-gray-300">{education.degree}</p>
            <p className="mt-1 text-sm font-semibold text-[#e07030]">{education.detail}</p>
          </div>
          <div className="skills-fade rounded-2xl border border-white/[0.07] bg-[#111113] p-6 md:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c2622a]">Certifications</span>
            <ul className="mt-4 space-y-3">
              {certifications.map((cert) => (
                <li key={cert} className="flex gap-3 text-sm leading-7 text-gray-300">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c2622a]" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-gray-500">Languages: {languages.join(', ')}</p>
          </div>
        </div>
      </section>
      </>)}

      <Footer />
    </div>
  );
};

export default Skills;
