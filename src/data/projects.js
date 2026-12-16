// ============================================================================
// PROJECTS DATA — Hiba Salim's PGPM Management Subject Projects & Live Links
// `quizTracks` maps each project to the hiring quiz outcomes:
//   'brand' | 'product' | 'consulting' | 'ops'
// ============================================================================

import vayoraImg from '../assets/images/vayora_air_comfort_1797416418977.jpg';
import musafirImg from '../assets/images/musafir_india_tourism_1797416419210.jpg';
import goZeroImg from '../assets/images/go_zero_retail_freezer_1797416420228.jpg';
import foruImg from '../assets/images/foru_digital_retail_1797416420562.jpg';
import qmentrImg from '../assets/images/qmentr_mentorship_platform_1797416421903.jpg';

export const projects = [
  {
    slug: 'vayora-consumer-behaviour',
    title: 'Vayora — Portable 4-in-1 Air Comfort',
    subject: 'Consumer Behaviour · Venture Lab',
    type: 'Consumer Behaviour',
    category: 'Brand & Consumer Behaviour',
    quizTracks: ['brand', 'product'],
    year: '2026',
    role: 'Group B4 · Consumer Research, Strategy & UX',
    thumbnail: vayoraImg,
    accentColor: '#FF1777',
    featured: true,
    oneLiner:
      'Dust (68%) & mosquitoes (62%) beat heat (49%) → repositioned from a cooler to an honestly scoped 4-in-1 purifier with a live single-product site.',
    headlineStat: {
      value: '71% Intent',
      label: 'Stated buy intent at ₹4,999 across n=100 convenience survey & n=10 interviews across 7 cities',
    },
    problem:
      'Urban renters and hostel students battle summer heat, winter smog, and monsoon mosquitoes using cluttered, power-hungry separate appliances—yet only 20 of 91 surveyed households owned an air purifier while 65 relied on an AC.',
    insight:
      'Sequential fieldwork (10 depth interviews + n=100 survey) overturned our starting assumption: dust & pollution (68%) and mosquitoes (62%) beat heat (49%). Cooling (54%), HEPA purification (53%), and mosquito protection (52%) tied in demand, while durability (31%), price (29%), and electricity cost (28%)—not price alone—created a "jack-of-all-trades" trust barrier.',
    idea:
      'Reposition Vayora from "a cooler with extras" to a purification-led personal air comfort venture ("Why Carry Multiple Devices When One Can Do More?") anchored on central-route honesty, clear ₹4,999 / ₹417 EMI framing, and zero exaggerated claims.',
    execution:
      'Built the live single-product website, a 7-stage airflow explainer with 14 labelled parts, an 8-point Havells website UX benchmark audit, a 12-entry Consumer Behaviour Decision Ledger, two-sided FAQ ("Is it an air conditioner? No"), a 10-user live site test (9/10 navigation & price clarity), and a 5-persona Red-Team Audit.',
    result:
      'Shipped a live venture storefront and full Consumer Behaviour dossier under Dr. Harish Kumar—grounding copy and checkout architecture in Elaboration Likelihood Model, perceived-risk mitigation, and India’s DPDP & Dark-Pattern guidelines.',
    gallery: [
      {
        src: '',
        caption: 'Research Pivot — Dust (68%) & Mosquitoes (62%) outranked heat (49%) across n=100',
        color: '#FF1777',
      },
      {
        src: '',
        caption: 'Live UX Architecture — 7-stage airflow stepper, 14 labelled parts & two-sided FAQ',
        color: '#D4FF1E',
      },
      {
        src: '',
        caption: 'Trust & Experimentation — Havells benchmark audit, 12-entry Decision Ledger & Red-Team review',
        color: '#B2ECEE',
      },
    ],
    tools: [
      'Consumer Insights',
      'Brand Strategy',
      'Product Management',
      'UX & Wireframing',
      'Figma',
      'GTM',
    ],
    learning:
      'Eight of ten interviewees doubted an all-in-one without lab proof—pair strong UX storytelling with published prototype CADR, noise, and power-cost telemetry before launching paid acquisition.',
    link: 'https://www.vayoraaa.com/index.html',
    linkLabel: 'Open Live Vayora Site',
    reportPdf: '/assets/aistudio/Vayora_CB_Project_Report_Group_B4_ed60c4a3.pdf',
  },
  {
    slug: 'musafir-india-tourism-analytics',
    title: 'Musafir — India Tourism Insights',
    subject: 'Business Analytics · Decision Support',
    type: 'Business Analytics',
    category: 'Analytics & Strategy',
    quizTracks: ['ops', 'consulting'],
    year: '2026',
    role: 'Group B1 · Statistical Modelling & Policy Dashboard',
    thumbnail: musafirImg,
    accentColor: '#6600FF',
    featured: true,
    oneLiner:
      'Footfall-led tourism budgets → OLS, K-Means (K=4) & ANOVA model across 100 Indian destinations pinpointing top undervalued hubs.',
    headlineStat: {
      value: '100 Hubs',
      label: '30 states/UTs & 208 columns analysed (Multiple OLS R² = 0.419, ANOVA F = 23.53, p = 2.84×10⁻¹¹)',
    },
    problem:
      'Public tourism funding is often path-dependent—pouring capital into already crowded destinations while overlooking high-potential hubs held back by fixable access, safety, or visitor-infrastructure bottlenecks.',
    insight:
      'Multiple OLS regression across 100 Indian destinations established Accessibility (+0.860, p = 0.018) and Safety (+0.550, p = 0.009) as the two statistically significant positive predictors of popularity, while K-Means (K=4) and one-way ANOVA proved destinations fall into structurally distinct peer clusters.',
    idea:
      'Shift from popularity-led spending to a constraint-led portfolio: rank destinations by Predicted − Actual Opportunity Gap, diagnose each hub’s weakest normalised dimension, and gate funding behind readiness.',
    execution:
      'Cleaned sparse columns and imputed missing rail-distance medians in Python/Colab, ran EDA, correlation, OLS, K-Means, ANOVA, and bottleneck scoring, and translated outputs into the live Musafir government decision-support dashboard.',
    result:
      'Identified the top undervalued cohort led by Kanatal (+2.14), Majuli Island (+2.12), Chakrata (+2.11), Kutch Interior Circuit (+2.07), and Dhanushkodi (+1.96), complete with a 3-tier 0–36 month pilot roadmap and monitoring scorecard under Prof. Bappaditya Mukhopadhyay.',
    gallery: [
      {
        src: '',
        caption: 'Regression & Correlations — Accessibility (+0.860) and Safety (+0.550) drive popularity',
        color: '#6600FF',
      },
      {
        src: '',
        caption: 'Peer Benchmarking — 4 K-Means clusters validated by ANOVA (F = 23.53)',
        color: '#B2ECEE',
      },
      {
        src: '',
        caption: 'Opportunity-Gap Shortlist — Kanatal (+2.14), Majuli (+2.12), Chakrata (+2.11) & constraint map',
        color: '#D4FF1E',
      },
    ],
    tools: [
      'Python',
      'Analytics',
      'Multiple OLS & ANOVA',
      'K-Means Clustering',
      'Dashboard Design',
      'Data Storytelling',
    ],
    learning:
      'A high predicted gap signals underperformance, not automatic demand—pair regression rankings with field ecological carrying-capacity audits, Tukey HSD tests, and local MSME spend tracking.',
    link: 'https://india-tourism-insights.ananya-pgpm27g.chatgpt.site/',
    linkLabel: 'Open Live Insights Dashboard',
    secondaryLink:
      'https://colab.research.google.com/drive/1doyd1qathDY79i8j2ib7hzkPpDVweSm2?usp=sharing',
    secondaryLinkLabel: 'Open Colab Notebook',
    reportPdf: '/assets/aistudio/India_Tourism_Final_Report_B1---_5cf378d6.pdf',
  },
  {
    slug: 'bayer-sustainable-consumption',
    title: 'Bayer — Sustainable Consumption Study',
    subject: 'Live Corporate Project · Operations & Behaviour',
    type: 'Live Corporate Project',
    category: 'Operations & Supply Chain',
    quizTracks: ['ops', 'brand', 'consulting'],
    year: '2026',
    role: 'Group 7 · Live Corporate Research Team',
    thumbnail: '/assets/aistudio/image_b7cbaa57.png',
    thumbnailObjectPosition: 'object-[33%_50%]',
    accentColor: '#FF5A1F',
    featured: true,
    oneLiner:
      '72% eco-intent drops to 20–25% under price/time friction → COM-B checkout choice architecture & reliability playbook for ages 18–30.',
    headlineStat: {
      value: '72% → 24%',
      label: 'Future eco-delivery intent vs actual selection when slightly costlier (n=100 survey + n=10 interviews)',
    },
    problem:
      'Young urban consumers aged 18–30 express high climate concern, yet fragmented fast deliveries and single-use packaging persist because sustainable options feel costlier, slower, or opaque at checkout.',
    insight:
      'Triangulating 100 survey responses with 10 semi-structured interviews via the COM-B model showed on-time reliability (3.73/5) beats raw speed (3.35/5), only 14% trust generic green claims (52% want impact explained), and ~50% say "it depends" on fees or urgency.',
    idea:
      'Replace moral persuasion with friction-free choice architecture: offer cost-neutral eco-delivery on non-urgent orders, show reliable arrival dates, consolidate nearby orders, and state concrete operational proof.',
    execution:
      'Analysed 13 Likert constructs and 4 checkout trade-off scenarios alongside Braun & Clarke thematic coding under Corporate Mentor Mr. Rohit Sharma (Bayer) and Faculty Mentor Dr. Vibhav Singh.',
    result:
      'Delivered a 5-part operational & marketing blueprint—spanning cost-neutral fee framing, tracking parity, verified consolidation explanations, and a controlled pilot scorecard tracking conversion and parcel damage.',
    gallery: [
      {
        src: '',
        caption: 'Intention-Behaviour Gap — 72% stated intent vs 20–25% adoption across 4 trade-off tests',
        color: '#FF5A1F',
      },
      {
        src: '',
        caption: 'COM-B Triangulation — Reliability (3.73/5) outscores speed (3.35/5) & 50–51% persuadable middle',
        color: '#D4FF1E',
      },
    ],
    tools: [
      'Supply Chain',
      'COM-B Framework',
      'Consumer Insights',
      'Excel',
      'Operations',
      'Choice Architecture',
    ],
    learning:
      'Hypothetical survey preferences inevitably inflate green choices—run live A/B checkout pilots measuring actual cart opt-in and last-mile consolidation unit costs before scaling.',
    link: '/assets/aistudio/Final_Report_Bayer_B7__1___1__796f7a70.pdf',
    linkLabel: 'Read Bayer Report (PDF)',
    reportPdf: '/assets/aistudio/Final_Report_Bayer_B7__1___1__796f7a70.pdf',
  },
  {
    slug: 'go-zero-offline-retail-expansion',
    title: 'Go Zero — Offline Retail Expansion',
    subject: 'Sales & Channel Strategy · SMCF',
    type: 'Sales & Channel Strategy',
    category: 'Operations & Supply Chain',
    quizTracks: ['brand', 'ops'],
    year: '2026',
    role: 'Group B5 · Omnichannel GTM & Trade Economics',
    thumbnail: goZeroImg,
    accentColor: '#FF1777',
    featured: true,
    oneLiner:
      '40% aware-but-untried consumers & tight freezer space → ₹99 exclusive Grab Cup, 15–20% retailer margin & Delhi NCR pilot.',
    headlineStat: {
      value: '8/9 Retailers',
      label: 'Surveyed Delhi NCR outlets willing to trial with 15–20% margin & 24-hour replenishment',
    },
    problem:
      'Digital-first healthy ice cream brand Go Zero already had awareness (43% tried, 40% aware-but-untried in our sample), yet lacked physical freezer visibility against entrenched incumbents (Amul 8/9, Mother Dairy 7/9) and faced scepticism over taste.',
    insight:
      'Delhi NCR consumer (n=30) and retailer (n=9) fieldwork converged on the exact launch formula: taste (16/30) matters far more than health-only claims, and both groups backed a 100–125 ml ₹99 single-serve cup—while 5/9 retailers flagged expiry and online-discount conflict.',
    idea:
      'Build a taste-first, three-sided value proposition (consumer, retailer, distributor) anchored by an offline-exclusive ₹99 Grab Cup (125 ml) and protected channel pricing.',
    execution:
      'Built buyer persona "Convince-Me Kavya", mapped D2C vs Quick Commerce (₹211) vs Modern Trade (₹227) vs General Trade (₹263) net realisations on ₹399/₹380 benchmark pricing, designed a 24-hour replenishment SLA, QR pack-to-digital loyalty loop, and 12-month gated rollout.',
    result:
      'Defined crisp pilot expansion gates (>15 units/freezer/week, <5% expiry, <48h cold-chain complaint recovery) starting in Delhi NCR Modern Trade & HORECA before scaling to general trade and Tier-1 cities.',
    gallery: [
      {
        src: '',
        caption: 'Consumer & Retailer Convergence — 16/30 taste-first insight & 100–125 ml ₹99 cup fit',
        color: '#FF1777',
      },
      {
        src: '',
        caption: 'Channel Economics Waterfall — ₹263 General Trade vs ₹211 Quick Commerce net realisation',
        color: '#B2ECEE',
      },
    ],
    tools: [
      'GTM',
      'Supply Chain',
      'Retail Margin',
      'Merchandising',
      'Pricing',
      'Channel Strategy',
    ],
    learning:
      'Physical expansion is an execution game, not a billboard exercise—treat the first four months as a sell-through learning loop and classify outlets monthly into scale, improve, or exit.',
    link: '/assets/aistudio/Go_Zero_Final_Report_B5_a44d0b3d.pdf',
    linkLabel: 'Read Go Zero Report (PDF)',
    reportPdf: '/assets/aistudio/Go_Zero_Final_Report_B5_a44d0b3d.pdf',
  },
  {
    slug: 'foru-digital-transformation-rfp',
    title: 'ForU — Digital Transformation RFP',
    subject: 'Digital Strategy & Consulting · RFP',
    type: 'Consulting & Digital Strategy',
    category: 'Consulting & Strategy',
    quizTracks: ['consulting', 'product'],
    year: '2026',
    role: 'GLIMfynity Advisory Team · Strategy & Design',
    thumbnail: foruImg,
    accentColor: '#6600FF',
    featured: true,
    oneLiner:
      '30% online revenue mix across 4 markets → 4-pillar, human-governed, AI-accelerated roadmap targeting 70% digital mix.',
    headlineStat: {
      value: '30% → 70%',
      label: 'Target online revenue shift across India, USA, Dubai & Singapore at 10x content velocity',
    },
    problem:
      'Established omnichannel retailer ForU operated stores across India, the USA, Dubai, and Singapore—where 86%–98.5% of shoppers buy online—but lagged digitally native rivals (Myntra, Quince, Love Bonito) in UX, multilingual content speed, and unified customer data.',
    insight:
      'Desk research plus a 4-market buyer survey (n=25) proved customer demand already existed; the bottleneck was producing localised assets across English, Hindi, and Arabic at SKU scale without breaking lean budgets or sidelining in-house teams.',
    idea:
      'Propose a human-in-the-loop, AI-accelerated four-pillar transformation (Website & App UX, Content & Asset Engine, Predictive/Support Ops, Upskilled In-House Partnership) delivered in three proof-gated phases.',
    execution:
      'Built 4 localized market personas (Priya, Rashid, Daniel, Michael), specified an interactive fit advisor and UPI/Apple Pay checkout, mapped AI-vs-Human review guardrails across 10 asset types, defined a Deep Navy & Gold visual identity direction, and structured a 90-day Phase 1 foundation.',
    result:
      'Delivered an agency RFP response demonstrating measurable conversion and 10x localisation output velocity within 90 days—without a 10x cost spike or parallel team replacement.',
    gallery: [
      {
        src: '',
        caption: '4-Market Persona Architecture — India, USA, Dubai & Singapore buying triggers & pain points',
        color: '#6600FF',
      },
      {
        src: '',
        caption: 'Human-in-the-Loop AI Model — 4 pillars, 10 asset types & 3-phase gated roadmap',
        color: '#D4FF1E',
      },
    ],
    tools: [
      'Consulting',
      'Product Management',
      'Digital Strategy',
      'Figma',
      'MECE & SWOT',
      'Growth',
    ],
    learning:
      'Transformation proposals win client buy-in when AI is framed as an execution accelerant around human brand governance—and when every budget tranche unlocks only after 90-day proof.',
    link: '/assets/aistudio/ForU_RFP_Response_Report_PDF__1__dc516158.pdf',
    linkLabel: 'Read ForU RFP Report (PDF)',
    reportPdf: '/assets/aistudio/ForU_RFP_Response_Report_PDF__1__dc516158.pdf',
  },
  {
    slug: 'qmentr-strategic-management',
    title: 'Qmentr — Mentorship Marketplace Strategy',
    subject: 'Strategic Management',
    type: 'Strategic Management',
    category: 'Consulting & Strategy',
    quizTracks: ['consulting', 'product'],
    year: '2026',
    role: 'Group B1 · Founder Fieldwork & Strategy Audit',
    thumbnail: qmentrImg,
    accentColor: '#FF5A1F',
    featured: true,
    oneLiner:
      '~300 mentors & broad platform scope → focused-differentiation beachhead, Build-Borrow-Buy & India-to-UAE CAGE roadmap.',
    headlineStat: {
      value: '~70% Conv.',
      label: 'Founder-reported social-media enquiry conversion vs 20–25% paid ads (~300 mentors, 80–100 sessions/mo)',
    },
    problem:
      'Career mentorship startup Qmentr (~₹50L funding, 8-member team, ~300 mentors) tried serving admissions, exams, counselling, and workshops simultaneously while onboarding mentors manually—diluting focus and marketplace utilisation.',
    insight:
      'Structured founder interview evidence paired with PESTEL, Porter’s Five Forces, VRIO, Value Net, and competitor audits (Topmate, ADPList, Preplaced, MentorCruise) showed mentor count alone is imitable; the real differentiator is an assessment-to-follow-up mentorship journey.',
    idea:
      'Commit to focused differentiation: validate 1–2 beachhead customer journeys in a 6–8 week pilot, standardise remote mentor verification, and retain a lean founder-led structure before scaling complexity.',
    execution:
      'Mapped all 13 Strategic Management course lenses onto primary interview transcripts under Dr. Swapnil Sahoo, built a Value Chain & Build-Borrow-Buy matrix, and applied the CAGE Distance Framework to design a digital-first pilot for Malayalam-speaking diaspora in the UAE.',
    result:
      'Delivered a 3-priority action plan (6–8 week social/campus beachhead, automated mentor QA, and contribution/repeat-booking KPI gates) while separating verified operational facts from untested unit-economics gaps.',
    gallery: [
      {
        src: '',
        caption: 'Marketplace Positioning — Qmentr vs Topmate, ADPList, Preplaced & MentorCruise',
        color: '#FF5A1F',
      },
      {
        src: '',
        caption: '13-Lens Traceability & UAE CAGE Matrix — Build-Borrow-Buy and digital market-entry pilot',
        color: '#B2ECEE',
      },
    ],
    tools: [
      'Consulting',
      'Strategy',
      'Platform Strategy',
      'VRIO & Five Forces',
      'CAGE Framework',
      'Product Management',
    ],
    learning:
      'A 300-mentor directory creates idle supply unless bookings concentrate on 1–2 repeatable customer problems—measure active mentor utilisation and 60-day repeat sessions before expanding geographies.',
    link: '/assets/aistudio/B1_Qmentr_Report__2__08712d33.pdf',
    linkLabel: 'Read Qmentr Report (PDF)',
    reportPdf: '/assets/aistudio/B1_Qmentr_Report__2__08712d33.pdf',
  },
  {
    slug: '2go-perfumes-explorer',
    title: '2/GO — Dual-Capsule Explorer Fragrance Brand',
    subject: 'Brand Creation · Explorer Archetype',
    type: 'Brand & Product Concept',
    category: 'Brand & Consumer Behaviour',
    quizTracks: ['brand', 'product'],
    year: '2026',
    role: 'Founder · Brand Strategy, Product Design & Web Experience',
    thumbnail: '/assets/aistudio/01_THE_ESCAPE_c3b85dd8.png',
    thumbnailFit: 'contain',
    accentColor: '#F7E7CE',
    featured: true,
    oneLiner:
      'Built from the Explorer brand archetype → 2 × 10 ml dual-ended travel capsule ("Two Scents. Zero Limits.") starting with The Escape (Citrus Rush + Coconut Drift at ₹499).',
    headlineStat: {
      value: '2 × 10 ml · ₹499',
      label: 'Dual-ended travel-ready perfume capsule pairing two moods across 8 Explorer-coded editions',
    },
    problem:
      'Traditional fragrance bottles force buyers into one static mood per day and are too fragile or bulky for constant movement—leaving restless, on-the-go Explorers unable to shift effortlessly from daytime discovery to midnight energy.',
    insight:
      'Mapping fragrance behaviour through the Explorer brand archetype revealed that curiosity, autonomy, and day-to-night contrast drive emotional loyalty far more than traditional luxury tropes—consumers want portable duality in one intentional object.',
    idea:
      'Create TWO/GO ("Two Scents. Zero Limits.")—a bold, modular dual-ended perfume capsule brand and D2C website built around freedom of movement, adventurous duality ("A sunny escape in a bottle" like The Escape: Citrus Rush + Coconut Drift), and interactive scent discovery.',
    execution:
      'Designed the punchy two-tone capsule and packaging system, crafted an 8-capsule Explorer lineup (The Escape, The Daydream, The Nightrider), built an interactive Scent Quiz and 3D capsule studio view, and launched the live e-commerce showcase with ₹499 hero pricing.',
    result:
      'Shipped a complete D2C fragrance brand and responsive web storefront uniting industrial packaging sensibilities, Explorer-archetype storytelling, quiz-led personalisation, and seamless bag checkout.',
    gallery: [
      {
        src: '/assets/aistudio/01_THE_ESCAPE_c3b85dd8.png',
        caption: 'Hero SKU: The Escape — Citrus Rush + Coconut Drift (2 × 10 ml Dual Perfume · ₹499)',
        color: '#F7E7CE',
      },
      {
        src: '',
        caption: 'Explorer Archetype Architecture — Adventurous & Carefree dual-mood storytelling',
        color: '#D4FF1E',
      },
      {
        src: '',
        caption: 'Interactive Scent Quiz & Live Storefront — Quiz-to-cart flow & 3D studio showcase',
        color: '#FF1777',
      },
    ],
    tools: [
      'Brand Archetypes',
      'Product Design',
      'Brand Strategy',
      'D2C E-Commerce',
      'UX & Interactive Quiz',
      'GTM',
    ],
    learning:
      'When a physical product solves a real portability problem, wrapping it in a clear brand archetype turns hardware duality into a sticky lifestyle badge—making the scent quiz the highest-leverage conversion hook.',
    link: 'https://2goperfumes.netlify.app/',
    linkLabel: 'Open Live 2/GO Website',
  },
  {
    slug: 'spms-student-parcel-management',
    title: 'SPMS — Student Parcel Management System',
    subject: 'Operations Management · DigiCampus Module',
    type: 'Operations Management',
    category: 'Operations & Supply Chain',
    quizTracks: ['ops', 'product'],
    year: '2026',
    role: 'Operations & Systems Design',
    thumbnail: '/assets/aistudio/spms_operations_overview.png',
    thumbnailFit: 'contain',
    accentColor: '#6600FF',
    featured: true,
    oneLiner:
      'Campus mailroom bottlenecks → DigiCampus-integrated SPMS with 16-step tracking, auto rack/bin allocation, 14-field database & 6 live KPIs.',
    headlineStat: {
      value: '4 Racks · 256 Bins',
      label: '1,842 parcels tracked at 78% utilization across 16 workflow steps, 14 database fields & 6 service KPIs',
    },
    problem:
      'Campus security desks face manual parcel logs, disorganised storage piles, slow package retrieval, misplacement risk, and zero live visibility for students waiting on Amazon, Flipkart, Myntra, and Meesho deliveries.',
    insight:
      'Embedding SPMS directly as a native module inside DigiCampus—right alongside Academics, Calendar, Wallet, and Messages—turns passive delivery waiting into a self-service workflow with exact Rack & Bin visibility and verified handovers.',
    idea:
      'Design an end-to-end Student Parcel Management System uniting a 16-step operational tracking journey, a 14-attribute relational parcel database, automated Rack A–D / Bin slotting, and a 5-view live dashboard (Summary, Inventory Overview, Parcel Analytics, Operational Performance, and Student Module).',
    execution:
      'Mapped the full 16-step Parcel Tracking Journey (Courier Arrival → Security Entry → Student Validation → Auto Rack & Bin Allocation → Student Notification → OTP/ID Handover → Collected Status Update), specified the 14-field schema (Timestamps, Damage Status, Misplacement Flag, Staff ID), and prototyped dashboards tracking 1,842 total parcels across 4 racks (256 bins).',
    result:
      'Established a closed-loop mailroom operating model governed by 6 KPIs (Average Retrieval Time, Rack Utilization %, Collection Rate %, Average Storage Duration, Overdue Parcels, and Inventory Accuracy %) plus a student "Collect Now" screen displaying live Rack & Bin coordinates (e.g., Ready · Rack A · Bin 14).',
    gallery: [
      {
        src: '/assets/aistudio/spms_operations_overview.png',
        caption: 'Operations Overview — 1,842 Total Parcels, 96 Today’s Arrivals, 71 Pickups & 78% Rack Utilization',
        color: '#6600FF',
      },
      {
        src: '/assets/aistudio/spms_inventory_overview.png',
        caption: 'Inventory Overview — Live occupancy across 4 active racks & 256 bins (Ground Lobby, Annex, Hostel & Cold/Fragile)',
        color: '#B2ECEE',
      },
      {
        src: '/assets/aistudio/spms_parcel_analytics.png',
        caption: 'Parcel Analytics — 14-day inflow trend, courier mix (Amazon, Flipkart, Myntra, Meesho) & size split',
        color: '#D4FF1E',
      },
    ],
    tools: [
      'Operations',
      'Process Flow',
      'Inventory Control',
      'Dashboard Design',
      'Database Schema',
      'Product Management',
    ],
    learning:
      'Embedding parcel alerts inside the campus app students already open daily—backed by automated bin allocation and OTP/Student ID verification—turns a messy physical queue into a measurable, auditable inventory system.',
    link: '/assets/aistudio/OPERATIONAL_MANAGEMENT__f41d9a2e.pdf',
    linkLabel: 'Read Operations Report (PDF)',
    reportPdf: '/assets/aistudio/OPERATIONAL_MANAGEMENT__f41d9a2e.pdf',
  },
];
