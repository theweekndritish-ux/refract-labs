import 'dotenv/config';
import mongoose from 'mongoose';
import Admin from './models/Admin.js';
import Team from './models/Team.js';
import Work from './models/Work.js';
import Testimonial from './models/Testimonial.js';
import Resume from './models/Resume.js';

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Seed admin
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@refractlabs.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await Admin.create({ email: adminEmail, password: adminPassword });
    console.log(`✅ Admin user created (${adminEmail})`);
  } else {
    console.log('ℹ️  Admin user already exists');
  }

  // Seed team
  if ((await Team.countDocuments()) === 0) {
    await Team.insertMany([
      { name: 'Ritish Sharma', role: 'Full Stack Software Engineer | AI / GenAI Applications', image: '/ritish-sharma.png', description: 'Full Stack Software Engineer with 2+ years of experience building AI-powered SaaS applications using Vue.js, React, TypeScript, Java/Spring Boot and Node.js.', social: { linkedin: 'https://linkedin.com/in/ritish-sharma-qstn' } },
    ]);
    console.log('✅ Team members seeded');
  }

  // Seed works
  if ((await Work.countDocuments()) === 0) {
    await Work.insertMany([
      { title: 'Adgentic', type: 'AI / SaaS', image: '/works/adgentic-1.jpg', images: ['/works/adgentic-1.jpg', '/works/adgentic-2.jpg', '/works/adgentic-3.jpg', '/works/adgentic-4.jpg'], description: 'AI advertising SaaS platform for commercial generation and campaign management — built with Vue 3/Vuetify, a Node.js BFF, Spring Boot and MySQL in a monorepo.', link: 'https://adgentic.tv', featuredOnHome: true },
      { title: 'KYNA Physiotherapy Website', type: 'Web Development', image: '/works/kyna-1.jpg', images: ['/works/kyna-1.jpg', '/works/kyna-2.jpg', '/works/kyna-3.jpg', '/works/kyna-4.jpg'], description: '7-page, multi-clinic website built with React 19, TypeScript, Vite and Tailwind CSS, with Framer Motion/GSAP animations, API-driven content and an admin dashboard — 100/100 Lighthouse SEO score.', link: 'https://kynaphysiotherapy.com', featuredOnHome: true },
      { title: 'Himaani Holidays', type: 'Web Development', image: '/works/himaani-1.jpg', images: ['/works/himaani-1.jpg', '/works/himaani-2.jpg', '/works/himaani-3.jpg', '/works/himaani-4.jpg'], description: 'Himachal & India travel and tour booking platform — curated tour packages, special treks, destinations, custom trip planner, adventure activities, stays and enquiry/WhatsApp integration.', link: 'https://himaaniholidays.com/', featuredOnHome: true },
    ]);
    console.log('✅ Works seeded');
  }

  // Seed testimonials
  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany([
      { type: 'text', quote: '"Working with you completely transformed how we present our brand online. The attention to detail is unmatched."', name: 'Arjun Mehta', role: 'Founder', company: 'NovaTech', stars: 5, avatarColor: '#c2622a', featuredOnHome: true },
      { type: 'text', quote: '"Delivered ahead of schedule with zero compromises on quality. Our conversion rate went up 40% within the first month."', name: 'Priya Singh', role: 'Marketing Director', company: 'Luminary Co', stars: 5, avatarColor: '#6644bb', featuredOnHome: true },
      { type: 'text', quote: '"I have worked with many freelancers but none matched this level of craft and communication. Truly a premium experience."', name: 'Rohit Sharma', role: 'CEO', company: 'Apex Studio', stars: 5, avatarColor: '#226644', featuredOnHome: true },
      { type: 'text', quote: '"You understood our vision on the first call itself. What you built exceeded every expectation we had."', name: 'Sarah Mitchell', role: 'Product Head', company: 'Orbit Labs', stars: 5, avatarColor: '#aa3344', featuredOnHome: true },
      { type: 'text', quote: '"Fast, professional, and genuinely talented. The final product speaks for itself."', name: 'Vikram Nair', role: 'Co-Founder', company: 'Stealth Ventures', stars: 5, avatarColor: '#884422', featuredOnHome: false },
      { type: 'video', quote: '"You brought clarity, speed, and a premium digital presence we finally feel proud to share."', name: 'Tanner Balisky', role: 'CEO', company: 'Bad Birdie', stars: 5, avatarColor: '#224488', duration: '1:24', featuredOnHome: false },
      { type: 'video', quote: '"Every milestone felt intentional. You moved fast and never sacrificed quality."', name: 'James Ortega', role: 'Director', company: 'Nova Labs', stars: 5, avatarColor: '#448822', duration: '2:10', featuredOnHome: false },
    ]);
    console.log('✅ Testimonials seeded');
  }

  // Seed resume / skills content
  if ((await Resume.countDocuments()) === 0) {
    await Resume.create({
      skillGroups: [
        { title: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'C++', 'SQL', 'HTML5', 'CSS3'] },
        { title: 'Frontend', items: ['Vue.js 3', 'React', 'Angular', 'Ionic', 'Vuetify', 'Pinia', 'Redux', 'Tailwind CSS', 'Material-UI'] },
        { title: 'Backend', items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'Microservices', 'JWT', 'OAuth 2.0', 'Stripe', 'Webhooks'] },
        { title: 'AI / GenAI', items: ['OpenAI', 'Claude', 'Gemini', 'ElevenLabs', 'RunwayML', 'Fal AI', 'Prompt Engineering', 'RAG'] },
        { title: 'Data / DevOps', items: ['MySQL', 'MongoDB', 'Docker', 'Jenkins', 'GitHub Actions', 'Git', 'Vercel', 'Render', 'AWS (basics)'] },
        { title: 'Practices', items: ['Unit Testing', 'Code Review', 'OOP', 'SOLID', 'Agile/Scrum', 'SEO'] },
      ],
      experience: [
        {
          role: 'Software Engineer – Full Stack',
          company: 'Aman Technologies',
          location: 'Noida, India',
          period: 'Apr 2025 – Present',
          points: [
            'Integrated OpenAI GPT-4, Claude, Gemini, ElevenLabs, RunwayML and Fal AI into a Vue.js app, reducing AI-driven campaign creation time by 60%.',
            'Built Stripe billing workflows with Java/Spring Boot and MySQL — payment methods, offer codes, credits, invoices and webhooks.',
            'Developed layered Spring Boot REST APIs for offer-code management with validation, exception handling and tests.',
            "Delivered 10+ responsive pages with Vue 3, Vuetify, Pinia and Vue Router, plus the frontend UI for Adgentic's pixel tracking system.",
            'Managed Jenkins CI/CD pipelines, environment configuration and releases in Agile/Scrum teams.',
          ],
        },
        {
          role: 'Full Stack Developer',
          company: 'The SkyIt',
          location: 'Mumbai, India',
          period: 'Jan 2025 – Mar 2025',
          points: [
            'Built a mobile-first company website using React, TypeScript and Tailwind CSS.',
            'Integrated REST APIs and optimized data fetching to improve time-to-interactive.',
          ],
        },
        {
          role: 'Software Engineer',
          company: 'Netgen IT Solutions',
          location: 'Shimla, India',
          period: 'May 2024 – Dec 2024',
          points: [
            'Developed News and Limo mobile apps with Angular, Ionic and WordPress REST APIs, improving performance by 40%.',
            'Built responsive helicopter and tent booking portals using React, TypeScript and Material-UI.',
          ],
        },
      ],
      education: {
        school: 'Chitkara University',
        location: 'Rajpura, Punjab',
        period: 'Aug 2020 – Aug 2024',
        degree: 'Bachelor of Engineering in Computer Science',
        detail: 'CGPA: 9.4/10',
      },
      certifications: [
        'IBM / Coursera: Developing Front-End Apps with React',
        'IBM / Coursera: Introduction to Web Development with HTML, CSS, JavaScript',
      ],
      languages: ['English', 'Hindi'],
    });
    console.log('✅ Resume / skills seeded');
  }

  await mongoose.disconnect();
  console.log('🎉 Seed complete');
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});

