// ============================================================================
// BRAND TEARDOWN LAB DATA — "Brands Under My Microscope"
// 6 consumer brand audits: Spotify Wrapped, Zomato, Amul, Nike, Duolingo, IKEA
// ============================================================================

import spotifyLogoImg from '../assets/images/spotify_wrapped_logo_card_1797425922716.jpg';
import zomatoLogoImg from '../assets/images/zomato_brand_logo_card_1797425923514.jpg';
import amulLogoImg from '../assets/images/amul_brand_logo_card_1797425925037.jpg';
import nikeLogoImg from '../assets/images/nike_brand_logo_card_1797425926010.jpg';
import duolingoLogoImg from '../assets/images/duolingo_brand_logo_card_1797425926068.jpg';
import ikeaLogoImg from '../assets/images/ikea_brand_logo_card_1797425924582.jpg';

export const teardowns = [
  {
    slug: 'spotify-wrapped',
    brand: 'Spotify Wrapped',
    subtitle: 'The psychology behind going viral',
    category: 'Consumer Tech / Viral Loop',
    verdictScore: 9.2,
    color: '#D4FF1E',
    textColor: '#120D16',
    image: spotifyLogoImg,
    summary:
      'Spotify transformed personal listening data into an annual storytelling experience—making users the main characters of their own music stories.',
    strategy:
      'Spotify transformed personal listening data into an annual storytelling experience. Instead of simply presenting statistics, it made users the main characters of their own music stories.',
    psychology:
      'People love discovering and expressing their identities. Spotify Wrapped taps into self-expression, nostalgia and social belonging.',
    whatWorks: [
      'Highly personalised experiences.',
      'Strong emotional connection.',
      'Shareable content that encourages organic reach.',
      'A recurring campaign that builds anticipation.',
    ],
    marketingTake:
      "The genius isn't just the data. It's how Spotify turns data into something people want to talk about.",
    opportunity:
      'Introduce monthly mini-Wrapped experiences to maintain engagement throughout the year.',
    hotspots: [
      {
        id: 'sw-1',
        x: 24,
        y: 30,
        type: 'works',
        label: 'The Strategy',
        text: 'Spotify transformed personal listening data into an annual storytelling experience. Instead of simply presenting statistics, it made users the main characters of their own music stories.',
      },
      {
        id: 'sw-2',
        x: 68,
        y: 28,
        type: 'works',
        label: 'The Consumer Psychology',
        text: 'People love discovering and expressing their identities. Spotify Wrapped taps into self-expression, nostalgia and social belonging.',
      },
      {
        id: 'sw-3',
        x: 34,
        y: 68,
        type: 'works',
        label: 'My Marketing Take',
        text: "The genius isn't just the data. It's how Spotify turns data into something people want to talk about.",
      },
      {
        id: 'sw-4',
        x: 72,
        y: 72,
        type: 'fix',
        label: 'My Opportunity',
        text: 'Introduce monthly mini-Wrapped experiences to maintain engagement throughout the year.',
      },
    ],
  },
  {
    slug: 'zomato',
    brand: 'Zomato',
    subtitle: 'The power of having a personality',
    category: 'Foodtech / Brand Voice',
    verdictScore: 8.9,
    color: '#FF1777',
    textColor: '#FAF6F0',
    image: zomatoLogoImg,
    summary:
      'Zomato uses witty, conversational and culturally relevant communication to make a functional food delivery service memorable.',
    strategy:
      'Zomato uses witty, conversational and culturally relevant communication to make a functional food delivery service memorable.',
    psychology:
      'Humour and relatability make brand communication feel less like advertising and more like a conversation.',
    whatWorks: [
      'Distinctive brand voice.',
      'Timely cultural references.',
      'Relatable everyday situations.',
      'Consistent social media personality.',
    ],
    marketingTake:
      'A product can solve a problem, but a personality gives people a reason to remember the brand.',
    opportunity:
      'Build more hyperlocal food conversations that connect neighbourhood communities with local restaurants.',
    hotspots: [
      {
        id: 'zom-1',
        x: 26,
        y: 32,
        type: 'works',
        label: 'The Strategy',
        text: 'Zomato uses witty, conversational and culturally relevant communication to make a functional food delivery service memorable.',
      },
      {
        id: 'zom-2',
        x: 70,
        y: 30,
        type: 'works',
        label: 'The Consumer Psychology',
        text: 'Humour and relatability make brand communication feel less like advertising and more like a conversation.',
      },
      {
        id: 'zom-3',
        x: 36,
        y: 70,
        type: 'works',
        label: 'My Marketing Take',
        text: 'A product can solve a problem, but a personality gives people a reason to remember the brand.',
      },
      {
        id: 'zom-4',
        x: 72,
        y: 72,
        type: 'fix',
        label: 'My Opportunity',
        text: 'Build more hyperlocal food conversations that connect neighbourhood communities with local restaurants.',
      },
    ],
  },
  {
    slug: 'amul',
    brand: 'Amul',
    subtitle: 'The art of staying relevant',
    category: 'FMCG / Topical Storytelling',
    verdictScore: 9.0,
    color: '#FF5A1F',
    textColor: '#FAF6F0',
    image: amulLogoImg,
    summary:
      'Amul uses its iconic mascot and topical advertising to connect everyday brand communication with current events and popular culture.',
    strategy:
      'Amul uses its iconic mascot and topical advertising to connect everyday brand communication with current events and popular culture.',
    psychology:
      'Familiarity creates trust. Humour and timely references keep the brand culturally relevant across generations.',
    whatWorks: [
      'Consistent visual identity.',
      'Strong brand recall.',
      'Topical storytelling.',
      'Generational familiarity.',
    ],
    marketingTake:
      "Consistency doesn't mean staying the same. It means evolving while remaining recognisable.",
    opportunity:
      'Translate topical advertising into interactive digital conversations and audience participation.',
    hotspots: [
      {
        id: 'amul-1',
        x: 25,
        y: 34,
        type: 'works',
        label: 'The Strategy',
        text: 'Amul uses its iconic mascot and topical advertising to connect everyday brand communication with current events and popular culture.',
      },
      {
        id: 'amul-2',
        x: 69,
        y: 32,
        type: 'works',
        label: 'The Consumer Psychology',
        text: 'Familiarity creates trust. Humour and timely references keep the brand culturally relevant across generations.',
      },
      {
        id: 'amul-3',
        x: 35,
        y: 70,
        type: 'works',
        label: 'My Marketing Take',
        text: "Consistency doesn't mean staying the same. It means evolving while remaining recognisable.",
      },
      {
        id: 'amul-4',
        x: 71,
        y: 72,
        type: 'fix',
        label: 'My Opportunity',
        text: 'Translate topical advertising into interactive digital conversations and audience participation.',
      },
    ],
  },
  {
    slug: 'nike',
    brand: 'Nike',
    subtitle: 'Selling a feeling, not a product',
    category: 'Sportswear / Aspirational Positioning',
    verdictScore: 9.1,
    color: '#6600FF',
    textColor: '#FAF6F0',
    image: nikeLogoImg,
    summary:
      'Nike builds its brand around ambition, determination and personal achievement rather than focusing only on product features.',
    strategy:
      'Nike builds its brand around ambition, determination and personal achievement rather than focusing only on product features.',
    psychology:
      'Consumers connect with aspiration and identity. Nike makes people feel that they are part of a larger story.',
    whatWorks: [
      'Emotional storytelling.',
      'Aspirational positioning.',
      'Strong brand associations.',
      'Consistent messaging.',
    ],
    marketingTake:
      "The strongest brands don't just tell people what they offer. They make people believe in what they can become.",
    opportunity:
      'Create more community-driven campaigns celebrating everyday athletes and personal achievements.',
    hotspots: [
      {
        id: 'nike-1',
        x: 27,
        y: 32,
        type: 'works',
        label: 'The Strategy',
        text: 'Nike builds its brand around ambition, determination and personal achievement rather than focusing only on product features.',
      },
      {
        id: 'nike-2',
        x: 71,
        y: 34,
        type: 'works',
        label: 'The Consumer Psychology',
        text: 'Consumers connect with aspiration and identity. Nike makes people feel that they are part of a larger story.',
      },
      {
        id: 'nike-3',
        x: 34,
        y: 70,
        type: 'works',
        label: 'My Marketing Take',
        text: "The strongest brands don't just tell people what they offer. They make people believe in what they can become.",
      },
      {
        id: 'nike-4',
        x: 70,
        y: 72,
        type: 'fix',
        label: 'My Opportunity',
        text: 'Create more community-driven campaigns celebrating everyday athletes and personal achievements.',
      },
    ],
  },
  {
    slug: 'duolingo',
    brand: 'Duolingo',
    subtitle: 'Making learning impossible to ignore',
    category: 'EdTech / Mascot & Habit',
    verdictScore: 8.8,
    color: '#B2ECEE',
    textColor: '#120D16',
    image: duolingoLogoImg,
    summary:
      'Duolingo uses humour, its recognisable mascot and platform-native content to create an unconventional social media personality.',
    strategy:
      'Duolingo uses humour, its recognisable mascot and platform-native content to create an unconventional social media personality.',
    psychology:
      'Entertainment, humour and community participation make people more likely to engage with the brand.',
    whatWorks: [
      'Memorable brand character.',
      'Internet-native communication.',
      'Relatable humour.',
      'Strong social engagement.',
    ],
    marketingTake:
      "A brand doesn't always need to sound serious to be taken seriously.",
    opportunity:
      'Connect social media challenges with real learning milestones to strengthen the relationship between engagement and product usage.',
    hotspots: [
      {
        id: 'duo-1',
        x: 28,
        y: 32,
        type: 'works',
        label: 'The Strategy',
        text: 'Duolingo uses humour, its recognisable mascot and platform-native content to create an unconventional social media personality.',
      },
      {
        id: 'duo-2',
        x: 72,
        y: 32,
        type: 'works',
        label: 'The Consumer Psychology',
        text: 'Entertainment, humour and community participation make people more likely to engage with the brand.',
      },
      {
        id: 'duo-3',
        x: 34,
        y: 72,
        type: 'works',
        label: 'My Marketing Take',
        text: "A brand doesn't always need to sound serious to be taken seriously.",
      },
      {
        id: 'duo-4',
        x: 70,
        y: 74,
        type: 'fix',
        label: 'My Opportunity',
        text: 'Connect social media challenges with real learning milestones to strengthen the relationship between engagement and product usage.',
      },
    ],
  },
  {
    slug: 'ikea',
    brand: 'IKEA',
    subtitle: 'Turning everyday problems into brand experiences',
    category: 'Retail / Experience Design',
    verdictScore: 9.0,
    color: '#D4FF1E',
    textColor: '#120D16',
    image: ikeaLogoImg,
    summary:
      'IKEA combines accessible design, functional products and experience-led retail to make home furnishing approachable.',
    strategy:
      'IKEA combines accessible design, functional products and experience-led retail to make home furnishing approachable.',
    psychology:
      'Customers respond to solutions they can visualise in their own lives. IKEA makes it easier to imagine how products fit into everyday spaces.',
    whatWorks: [
      'Clear value positioning.',
      'Functional storytelling.',
      'Experience-led retail.',
      'Practical design solutions.',
    ],
    marketingTake:
      'The customer experience is not separate from marketing. It is part of the brand promise.',
    opportunity:
      'Offer personalised digital room-planning experiences for customers with smaller homes and limited spaces.',
    hotspots: [
      {
        id: 'ikea-1',
        x: 25,
        y: 34,
        type: 'works',
        label: 'The Strategy',
        text: 'IKEA combines accessible design, functional products and experience-led retail to make home furnishing approachable.',
      },
      {
        id: 'ikea-2',
        x: 70,
        y: 34,
        type: 'works',
        label: 'The Consumer Psychology',
        text: 'Customers respond to solutions they can visualise in their own lives. IKEA makes it easier to imagine how products fit into everyday spaces.',
      },
      {
        id: 'ikea-3',
        x: 34,
        y: 72,
        type: 'works',
        label: 'My Marketing Take',
        text: 'The customer experience is not separate from marketing. It is part of the brand promise.',
      },
      {
        id: 'ikea-4',
        x: 72,
        y: 72,
        type: 'fix',
        label: 'My Opportunity',
        text: 'Offer personalised digital room-planning experiences for customers with smaller homes and limited spaces.',
      },
    ],
  },
];
