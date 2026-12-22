// ============================================================================
// SITE CONFIGURATION — Edit your personal details, photos, copy & SEO here!
// Every [[PLACEHOLDER]] is marked so you can find and replace it easily.
// ============================================================================

export const site = {
  brandName: 'Hiba',
  tagline: 'Aesthetic eye. Strategic mind.',
  supportingLines: [
    'Looks good. Makes sense.',
    'Where design meets business sense.',
  ],
  heroIntro:
    "Hi, I'm Hiba—an MBA (PGPM) candidate who started in product design and somehow ended up happily inside regression models, retail margins, and last-mile routes. The through-line? I turn messy problems into plans people actually use.",
  heroStickyNote:
    'Sketchbook → spreadsheet → strategy deck. Plot twist: it all connects.',

  // Hero stats: count up on load, flip on hover to reveal the story behind each stat
  heroStats: [
    {
      id: 'exp',
      value: '3 Yrs',
      numericTarget: 3,
      suffix: ' Yrs',
      label: 'Building real products',
      story:
        'Started in product design—shipping real physical & digital work before stepping into MBA/PGPM strategy.',
      bg: '#D4FF1E',
      textColor: '#120D16',
    },
    {
      id: 'mba',
      value: 'MBA / PGPM',
      numericTarget: null,
      suffix: '',
      label: 'Management brain: live',
      story:
        'Deep in Marketing, Market Analytics, Consulting, Sales, Brand, Product Management, Growth, and Operations sprints.',
      bg: '#B2ECEE',
      textColor: '#120D16',
    },
    {
      id: 'cases',
      value: '8',
      numericTarget: 8,
      suffix: '',
      label: 'Management Case Files',
      story:
        'Vayora, Musafir Tourism Analytics, Bayer Live Project, Go Zero, ForU RFP, Qmentr, 2/GO Perfumes, and SPMS DigiCampus—backed by data & PDFs.',
      bg: '#FF5A1F',
      textColor: '#FAF6F0',
    },
  ],

  // Hero looping photo conveyor (7 frames of Hiba)
  heroPhotos: [
    {
      id: 'photo-1',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.38.56_PM_2ca975e5.jpeg',
      label: '01 / CRAFTING DETAILS',
      caption: 'Crafting details',
      objectPosition: 'object-[50%_18%]',
      color: '#FF1777',
      textColor: '#FAF6F0',
      tilt: '-3deg',
    },
    {
      id: 'photo-2',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.38.17_PM_077df8e0.jpeg',
      label: '02 / MBA GRAD',
      caption: 'Being professional MBA grad',
      objectPosition: 'object-[50%_38%]',
      color: '#D4FF1E',
      textColor: '#120D16',
      tilt: '2.5deg',
    },
    {
      id: 'photo-3',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.36.28_PM_d3ee9aae.jpeg',
      label: '03 / SOCIAL SERVICES',
      caption: 'Social services',
      objectPosition: 'object-[50%_32%]',
      color: '#6600FF',
      textColor: '#FAF6F0',
      tilt: '-2deg',
    },
    {
      id: 'photo-4',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.43.39_PM__1__3b3a529e.jpeg',
      label: '04 / PRESENTATION',
      caption: 'Presentation',
      objectPosition: 'object-[45%_72%]',
      color: '#B2ECEE',
      textColor: '#120D16',
      tilt: '3deg',
    },
    {
      id: 'photo-5',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.43.39_PM_6025a741.jpeg',
      label: '05 / BOXER',
      caption: 'Boxer',
      objectPosition: 'object-center',
      color: '#FF5A1F',
      textColor: '#FAF6F0',
      tilt: '-2.5deg',
    },
    {
      id: 'photo-6',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.50.13_PM_f61db13b.jpeg',
      label: '06 / EXPLORER',
      caption: 'Explorer',
      objectPosition: 'object-center',
      color: '#FF1777',
      textColor: '#FAF6F0',
      tilt: '2deg',
    },
    {
      id: 'photo-7',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.49.09_PM_bf61739c.jpeg',
      label: '07 / CASE COMP HUSTLE',
      caption: 'Case comp hustle',
      objectPosition: 'object-[50%_28%]',
      color: '#D4FF1E',
      textColor: '#120D16',
      tilt: '-2deg',
    },
  ],

  marqueeItems: [
    'BRAND & MARKETING',
    'MARKET ANALYTICS',
    'CONSULTING',
    'SALES & CHANNEL',
    'PRODUCT MANAGEMENT',
    'GROWTH & OPS',
    'DESIGN THINKING',
  ],

  // Contact & Resume
  contact: {
    phone: '+91 9048466108',
    email: 'hiba.pgpm27g@greatlakes.edu.in',
    linkedin: 'https://www.linkedin.com/in/hiba-salim',
    instagram: '',
    youtube: '',
    resumePath: '/assets/aistudio/P2622027-GLIMG_00915625.pdf',
  },

  // About page content (Designer Hiba / Management Hiba + Why Hire Me + Currently + Unpopular opinions)
  about: {
    sideA: {
      badge: 'Designer Hiba',
      headline: 'DESIGN INSTINCTS. BUSINESS OUTCOMES.',
      copy: "I started in product design, obsessing over form, detail and why someone picks one object over another. That training became my edge in management: I understand customers, spot what's off before the market does, and turn creative ideas into plans with clear priorities, costs and outcomes. My sketchbook is still full of packaging critiques and half-built craft experiments, and now every one of them comes with a business question attached.",
      photo: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.38.56_PM_2ca975e5.jpeg',
      photoCaption: 'Crafting details',
      photoPosition: 'object-[50%_18%]',
      highlights: [
        'Product design roots → customer insight',
        'Packaging, user flows and brand voice → positioning and go-to-market',
        'Handmade craft discipline → attention to detail in execution',
        'Design thinking → structured problem-solving',
      ],
      skills: [
        'Figma',
        'Wireframing & Prototyping',
        'User Flows',
        'Packaging & Brand Voice',
        'Design Thinking',
      ],
      closingLine: 'Designer by training. Manager by choice.',
    },
    sideB: {
      badge: 'Management Hiba',
      headline: 'Business sense backed by spreadsheets.',
      copy: 'In my MBA (PGPM), I fell in love with the engine behind strong businesses: unit economics, structured consulting, product strategy, regression models, retail margins, and last-mile operations. Good taste matters way more when it moves the needle.',
      photo: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.38.17_PM_077df8e0.jpeg',
      photoCaption: 'Being professional MBA grad',
      photoPosition: 'object-[50%_38%]',
      highlights: [
        'Brand, Product, Consulting & GTM strategy',
        'SQL, Power BI, Tableau, Python & Excel Solver',
        'Supply chain, growth & merchandising logic',
      ],
      skills: [
        'Brand & GTM Strategy',
        'SQL & Python',
        'Power BI & Tableau',
        'Excel Solver',
      ],
      closingLine: 'Frameworks first. Evidence always.',
    },
    whyHireMe: {
      headline: 'ONE HIRE. TWO BRAINS. ZERO FLUFF.',
      usp: 'Product-design management meets MBA strategy and ops rigour. I speak fluent moodboard AND fluent P&L.',
      targetEmployer:
        'Built for teams hiring across Marketing, Market Analytics, Consulting, Sales, Brand, Product Management, Growth, Operations and Strategy.',
      promise: "I'll bring the big idea AND the business case.",
      whatYouGet: [
        {
          title: 'Designer eyes',
          detail: 'Customer empathy, product craft & sharp visual communication.',
        },
        {
          title: 'Management brain',
          detail: 'Unit economics, structured problem-solving & execution discipline.',
        },
        {
          title: 'Zero fluff',
          detail: 'Clear priorities, measurable proof & decks ready for Monday morning.',
        },
      ],
      proofPoints: [
        {
          label: '8 Management Case Files',
          detail: 'Consumer Behaviour, Analytics, Strategy, Live Ops, Retail & Brand.',
          to: '/projects',
        },
        {
          label: 'Awards & Receipts',
          detail: 'Verified competition wins, leadership & credentials.',
          to: '/awards',
        },
        {
          label: 'Live Sites & Research PDFs',
          detail: 'Explore Vayora, Musafir, Bayer, Go Zero, ForU, Qmentr, 2/GO & SPMS.',
          to: '/projects',
        },
      ],
    },
    currently: {
      reading: 'Consumer psychology & category strategy essays',
      watching: 'Founder teardowns & product launch dissections',
      listening: 'Marketing, product & ops operator podcasts',
      obsessingOver: 'Tactile packaging & last-mile shelf velocity',
    },
    unpopularOpinions: [
      'Most brand guidelines fail because nobody designed them for a Tuesday afternoon deadline.',
      '"Data-driven" without user empathy is just expensive guessing.',
      'Packaging and onboarding are still the most underrated growth channels.',
    ],
    interests: [
      'Boxing',
      'Paper & tactile craft',
      'Shelf-spotting in supermarkets',
      'Chai tasting',
      'Brand teardowns',
    ],
  },

  // SEO & Analytics
  seo: {
    siteUrl: 'https://hiba-portfolio.netlify.app',
    defaultTitle: 'Hiba — Aesthetic Eye. Strategic Mind.',
    defaultDescription:
      'Portfolio of Hiba, an MBA (PGPM) candidate who started in product design. Where design meets business sense.',
    ogImage: '/og-image.svg',
  },

  // Set ANALYTICS_ID to your Plausible domain or GA4 Measurement ID (e.g. "G-XXXXXXXXXX")
  ANALYTICS_ID: '',

  marketingMindset: {
    eyebrow: '05 / MY MARKETING MINDSET',
    headline: 'LOOKING BEYOND THE CAMPAIGN.',
    paragraphs: [
      "What makes a brand memorable isn't always what it says. It's how it makes people think, feel and act.",
      'I believe great marketing sits at the intersection of consumer psychology, creativity, product thinking and business strategy.',
    ],
    mantra: 'OBSERVE. QUESTION. DECODE. CREATE.',
    closing: 'And then, find a better way to do it.',
  },

  footerNote: 'Made with too much chai and a lot of spreadsheets',
};
