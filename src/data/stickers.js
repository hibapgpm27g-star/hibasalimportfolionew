// ============================================================================
// STICKER BOARD POOL & GRID PLACEMENT
// Pool of curated professional + quirky stickers; board displays up to 15:
//   2 Achievements (from verified featured awards only — hidden if none)
//   4 Skills, 3 Tools, 3 Quotes, 2 Beyond work, 1 CTA
// Colours by meaning:
//   Achievements: Hot Pink (#FF1777)
//   Skills:       Lime     (#D4FF1E)
//   Tools:        Aqua     (#B2ECEE)
//   Quotes:       Purple   (#6600FF)
//   Beyond work:  Cream    (#FAF6F0)
//   CTA:          Orange   (#FF5A1F)
// ============================================================================

export const CATEGORY_COLORS = {
  Achievements: { bg: '#FF1777', textColor: '#FAF6F0' },
  Skills: { bg: '#D4FF1E', textColor: '#120D16' },
  Tools: { bg: '#B2ECEE', textColor: '#120D16' },
  Quotes: { bg: '#6600FF', textColor: '#FAF6F0' },
  'Beyond work': { bg: '#FAF6F0', textColor: '#120D16' },
  CTA: { bg: '#FF5A1F', textColor: '#FAF6F0' },
};

export const stickerPool = {
  skills: [
    {
      id: 'stk-skill-brand',
      label: 'Brand Strategy',
      category: 'Skills',
      story: 'Positioning that cuts through category noise and creates a clear memory hook.',
    },
    {
      id: 'stk-skill-insights',
      label: 'Consumer Insights',
      category: 'Skills',
      story: 'Spot what customers actually care about before building the deck or product.',
    },
    {
      id: 'stk-skill-gtm',
      label: 'Go-to-Market',
      category: 'Skills',
      story: 'Connecting audience, pricing, channels, and launch timing into one plan.',
    },
    {
      id: 'stk-skill-analytics',
      label: 'Data & Analytics',
      category: 'Skills',
      story: 'Turning cohorts, SQL queries, and margin math into clear commercial calls.',
    },
    {
      id: 'stk-skill-ops',
      label: 'Operations & Supply Chain',
      category: 'Skills',
      story: 'Every promise a brand makes eventually lands on inventory, schedules, and delivery.',
    },
  ],
  tools: [
    {
      id: 'stk-tool-analytics',
      label: 'Excel · Power BI · SQL · Tableau · Python',
      category: 'Tools',
      story: 'My analytical toolkit for sizing markets, diagnosing funnels, and backing decisions with numbers.',
    },
    {
      id: 'stk-tool-figma',
      label: 'Figma',
      category: 'Tools',
      story: 'Wireframes, user flows, and visual clarity—testing product ideas before shipping.',
    },
    {
      id: 'stk-tool-primavera',
      label: 'Oracle Primavera P6',
      category: 'Tools',
      story: 'Project scheduling, critical path thinking, and resource allocation without chaos.',
    },
  ],
  quotes: [
    {
      id: 'stk-quote-simple',
      label: 'Make it simple, then make it stick.',
      category: 'Quotes',
      story: 'If a customer needs a manual to understand the value, simplify the pitch.',
    },
    {
      id: 'stk-quote-pnl',
      label: 'Design with the P&L in mind.',
      category: 'Quotes',
      story: 'Great taste is a multiplier when it also protects unit economics and margins.',
    },
    {
      id: 'stk-quote-budgets',
      label: 'Brands are people with budgets.',
      category: 'Quotes',
      story: 'Personality earns attention; commercial discipline lets a brand keep showing up.',
    },
    {
      id: 'stk-quote-consulting',
      label: 'Structured consulting mindset',
      category: 'Quotes',
      story: 'Break ambiguous problems into MECE trees so teams can decide and move fast.',
    },
  ],
  beyondWork: [
    {
      id: 'stk-beyond-boxing',
      label: 'Boxing: discipline under pressure',
      category: 'Beyond work',
      story: 'Footwork, composure, and fast pattern reading—pretty handy in pitch rooms too.',
    },
    {
      id: 'stk-beyond-crafting',
      label: 'Crafting: detail-first execution',
      category: 'Beyond work',
      story: 'Building physical things by hand keeps your eye sharp for proportion and finish.',
    },
    {
      id: 'stk-beyond-chai',
      label: 'Chai-fuelled brainstorms',
      category: 'Beyond work',
      story: 'Hot ginger chai powers late-night case sprints, teardowns, and better whiteboarding.',
    },
  ],
  cta: [
    {
      id: 'stk-cta-talk',
      label: "Let's talk →",
      category: 'CTA',
      to: '/contact',
      story: 'Open to Marketing, Market Analytics, Consulting, Sales, Brand, Product Management, Growth, Operations & Strategy.',
    },
  ],
};

function isCleanEntry(text) {
  if (!text || typeof text !== 'string') return false;
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (trimmed.includes('[[') || trimmed.includes(']]')) return false;
  if (/^SAMPLE\b/i.test(trimmed)) return false;
  return true;
}

function deterministicHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rotatePick(pool, count, seed, offsetSalt) {
  const valid = pool.filter((item) => isCleanEntry(item.label) && isCleanEntry(item.story));
  if (valid.length <= count) return valid;
  const start = (seed + offsetSalt) % valid.length;
  const picked = [];
  for (let i = 0; i < count; i++) {
    picked.push(valid[(start + i) % valid.length]);
  }
  return picked;
}

/**
 * Builds up to 15 stickers from the pool and assigns non-overlapping
 * grid coordinates (desktop 4x4 and mobile 2x8), keeping the bottom-right cell
 * clear of the floating "30-Second Version" corner button.
 */
export function buildStickerBoard(awardsList = [], seed = 0, isMobile = false) {
  // Achievements come ONLY from verified featured entries in awards data
  const verifiedFeaturedAwards = (awardsList || []).filter(
    (a) => a.featured && isCleanEntry(a.title) && isCleanEntry(a.story)
  );

  const achievementPool = verifiedFeaturedAwards.map((a) => ({
    id: `stk-award-${a.slug}`,
    label: `${a.emoji ? `${a.emoji} ` : ''}${a.title}`,
    category: 'Achievements',
    story: a.receiptLine || a.story,
  }));

  const selected = [
    ...rotatePick(achievementPool, 2, seed, 0),
    ...rotatePick(stickerPool.skills, 4, seed, 1),
    ...rotatePick(stickerPool.tools, 3, seed, 2),
    ...rotatePick(stickerPool.quotes, 3, seed, 3),
    ...rotatePick(stickerPool.beyondWork, 2, seed, 4),
    ...rotatePick(stickerPool.cta, 1, seed, 5),
  ];

  // Grid cells: 4 cols x 4 rows on desktop (16 cells, skip bottom-right [3,3] -> 15 safe slots)
  // Mobile: 2 cols x 8 rows (16 cells, skip bottom-right [1,7] -> 15 safe slots)
  const cols = isMobile ? 2 : 4;
  const rows = isMobile ? 8 : 4;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Reserve bottom-right cell so no sticker ever sits beneath "30-Second Version"
      if (r === rows - 1 && c === cols - 1) continue;
      cells.push({ r, c });
    }
  }

  // Deterministic shuffle of cell order based on seed
  const orderedCells = [...cells].sort((a, b) => {
    const ha = deterministicHash(`${seed}-${a.r}-${a.c}`);
    const hb = deterministicHash(`${seed}-${b.r}-${b.c}`);
    return ha - hb;
  });

  return selected.map((item, idx) => {
    const palette = CATEGORY_COLORS[item.category] || {
      bg: '#FAF6F0',
      textColor: '#120D16',
    };
    const cell = orderedCells[idx % orderedCells.length];
    const h = deterministicHash(`${item.id}-${seed}-${idx}`);

    // Small bounded offset & slight rotation so stickers feel lively without overlapping neighbors
    const jitterX = ((h % 5) - 2) * (isMobile ? 0.6 : 0.75); // -1.5% .. +1.5%
    const jitterY = (((h >> 4) % 5) - 2) * (isMobile ? 0.5 : 0.75);
    const rotate = (((h >> 8) % 7) - 3) * 1.1; // ~ -3.3deg .. +3.3deg

    const colSpan = isMobile ? 46 : 23;
    const baseLeft = isMobile ? 4 : 3.5;
    const rowSpan = isMobile ? 10.2 : 19;
    const baseTop = isMobile ? 8 : 13;

    return {
      ...item,
      bg: palette.bg,
      textColor: palette.textColor,
      x: Number((baseLeft + cell.c * colSpan + jitterX).toFixed(2)),
      y: Number((baseTop + cell.r * rowSpan + jitterY).toFixed(2)),
      rotate: Number(rotate.toFixed(1)),
    };
  });
}
