export const SERVICES_DATA = [
  {
    id: 1,
    slug: 'web-design',
    num: '01',
    title: 'Web Design',
    tag: 'Strategy · UX / UI · Visual Direction',
    headline: 'Web design shaped around clarity and conversion.',
    lead: 'Strategy, information architecture, UX/UI, responsive design and visual direction. We start with the content and the goal — not the layout — so every decision has a reason behind it.',
    overview:
      'Good design is not decoration added at the end. We structure the hierarchy, navigation, typography, and responsive layout around how your audience reads, evaluates, and decides — creating interfaces that feel effortless on every screen.',
    idealFor: [
      'Founders launching a flagship product or company site',
      'Teams replacing an outdated template with a cohesive system',
      'Businesses needing clear positioning before engineering begins',
    ],
    pillars: [
      {
        t: 'Information Architecture',
        d: 'We map the pages, the hierarchy and the navigation before any layout decisions are made — so the structure holds up as the site grows.',
      },
      {
        t: 'UX / UI Design',
        d: 'Interface design grounded in real content and real user flows — not placeholder text and lorem ipsum.',
      },
      {
        t: 'Visual Direction',
        d: 'Typography, colour, spacing and imagery defined as a system that stays consistent across every page and screen.',
      },
      {
        t: 'Responsive Systems',
        d: 'Fluid grids, optical type scaling, and touch-ready interactions designed simultaneously for desktop, tablet, and mobile.',
      },
    ],
    deliverables: [
      'Site map & content hierarchy',
      'Wireframes & user flow architecture',
      'Complete UI design system & tokens',
      'Responsive desktop, tablet & mobile layouts',
    ],
  },
  {
    id: 2,
    slug: 'web-development',
    num: '02',
    title: 'Web Development',
    tag: 'Front-End · CMS · Performance',
    headline: 'Fast, maintainable engineering built for the long term.',
    lead: "Fast, responsive and maintainable websites built around each project's requirements. Semantic markup, lightweight JavaScript and performance treated as a design decision.",
    overview:
      'Design only holds up if the build respects every detail. We write clean, semantic, component-driven front-end code paired with structured CMS models and strict performance budgets — so your site loads fast and stays easy to extend.',
    idealFor: [
      'Design studios needing a reliable front-end & CMS partner',
      'Growing teams migrating to modern React, Vite, or headless CMS',
      'Brands focused on Core Web Vitals, accessibility, and clean code',
    ],
    pillars: [
      {
        t: 'Front-End Development',
        d: 'Semantic HTML, modern CSS and lightweight JavaScript — built to be read, extended and maintained by another developer.',
      },
      {
        t: 'CMS & Dynamic Sites',
        d: 'Content modelled around how the team actually writes, publishes and updates — not around a template.',
      },
      {
        t: 'Performance & SEO',
        d: 'Fast first paint, zero layout shift, clean URLs and structured metadata as standard — not a post-launch checklist.',
      },
      {
        t: 'Production Reliability',
        d: 'Cross-browser QA, keyboard accessibility, and clean deployment pipelines with zero fragile third-party bloat.',
      },
    ],
    deliverables: [
      'Semantic, component-based front-end codebase',
      'CMS schema & editorial publishing setup',
      'Core Web Vitals & technical SEO optimisation',
      'Cross-device QA & deployment handoff',
    ],
  },
  {
    id: 3,
    slug: 'brand-identity',
    num: '03',
    title: 'Brand Identity',
    tag: 'Logo & Visual Systems · Guidelines',
    headline: 'Visual systems that hold together on every surface.',
    lead: 'Brand identities, visual systems and design direction — giving digital products and businesses a clear, cohesive presence across every touchpoint.',
    overview:
      'A strong identity does not rely on trends. We define the mark, typographic hierarchy, monochrome or restrained colour palette, and spatial rules as one unified system — ensuring your website, pitch decks, and product UI speak the same visual language.',
    idealFor: [
      'Early-stage startups establishing credibility from day one',
      'Independent studios & services unifying scattered visuals',
      'Companies preparing for a rebrand alongside a new website',
    ],
    pillars: [
      {
        t: 'Logo & Visual Systems',
        d: 'Marks, wordmarks and supporting graphic elements built to work at 16px in a browser tab and across a full screen.',
      },
      {
        t: 'Typography & Colour',
        d: 'Type pairing, scale and restrained colour palettes chosen for legibility, tone and long-term use.',
      },
      {
        t: 'Design Guidelines',
        d: 'Practical documentation covering how the identity is applied across web, product and print.',
      },
      {
        t: 'Digital Art Direction',
        d: 'Cohesive photography treatment, iconography, and grid rules tailored specifically for digital screens.',
      },
    ],
    deliverables: [
      'Primary mark, wordmark & responsive lockups',
      'Typography scale & colour system tokens',
      'Brand guidelines PDF / digital reference',
      'Web & social visual application kit',
    ],
  },
  {
    id: 4,
    slug: 'digital-experiences',
    num: '04',
    title: 'Digital Experiences',
    tag: 'Interactivity · Motion · Immersive',
    headline: 'Weighted motion and interaction with clear purpose.',
    lead: 'Interactive websites, motion design and custom web experiences that elevate how users explore and connect with a brand online.',
    overview:
      'Motion should clarify hierarchy, reward curiosity, and give digital interfaces physical weight — never slow down the reader. We choreograph scroll-linked sequences, micro-interactions, and custom web experiences that feel effortless and grounded.',
    idealFor: [
      'Product launches and flagship storytelling pages',
      'Brands wanting tactile scroll choreography & micro-interactions',
      'Teams building custom interactive web applications',
    ],
    pillars: [
      {
        t: 'Interactive Websites',
        d: 'Scroll-driven storytelling and tactile UI interactions that guide attention without getting in the way of reading.',
      },
      {
        t: 'Motion & Transitions',
        d: 'Weighted, purposeful animation built around user input — never decorative loops that slow the page down.',
      },
      {
        t: 'Custom Web Apps',
        d: 'Bespoke front-end applications, tools and calculators engineered for speed and everyday usability.',
      },
      {
        t: 'Reduced-Motion Craft',
        d: 'Every sequence respects system motion preferences and stays locked at 60fps across desktop and mobile.',
      },
    ],
    deliverables: [
      'Choreographed page & scroll motion system',
      'Interactive prototypes & micro-interactions',
      'Custom React / Canvas / WebGL components',
      'Performance-tuned animation architecture',
    ],
  },
];

export const getServiceBySlug = (slug) => SERVICES_DATA.find((s) => s.slug === slug);
